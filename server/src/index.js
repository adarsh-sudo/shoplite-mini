import mongoose from "mongoose";
import { config, redact } from "./config.js";
import { createApp } from "./app.js";
import Product from "./models/Product.js";

try {
  await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 5000 });
} catch (error) {
  console.error(`Could not connect to MongoDB at ${redact(config.mongoUri)}`);
  console.error(`  ${error.message}`);
  console.error("Start MongoDB, or point MONGODB_URI (server/.env) at a running one.");
  process.exit(1);
}
console.log(`MongoDB connected: database "${mongoose.connection.name}"`);

// The most common first-run slip: starting the API before loading the data
if ((await Product.estimatedDocumentCount()) === 0) {
  console.warn('Warning: there are no products yet. Run "npm run seed" to load the dummy data.');
}

const app = createApp(config);

const server = app.listen(config.port, (error) => {
  if (error) {
    console.error(`Could not listen on port ${config.port}: ${error.message}`);
    process.exit(1);
  }
  console.log(`ShopLite API running at http://localhost:${config.port}`);
});

// Ctrl+C: stop taking requests, close the database connection, then exit
for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => {
    server.close(async () => {
      await mongoose.disconnect();
      process.exit(0);
    });
  });
}
