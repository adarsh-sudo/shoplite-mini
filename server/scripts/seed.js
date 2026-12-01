// npm run seed
// Replaces the contents of the "products" collection with data/products.json
// (a snapshot of the DummyJSON catalogue). Safe to run repeatedly. Only touches
// the products collection of the database named in MONGODB_URI.
import { readFile } from "node:fs/promises";
import mongoose from "mongoose";
import { config, redact } from "../src/config.js";
import Product from "../src/models/Product.js";

try {
  const file = new URL("../data/products.json", import.meta.url);
  const records = JSON.parse(await readFile(file, "utf8"));

  // Validate everything first, so a bad record can't leave the collection half-replaced
  const documents = records.map((record) => new Product(record));
  await Promise.all(documents.map((doc) => doc.validate()));

  await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 5000 });
  console.log(`Connected to ${redact(config.mongoUri)}`);

  await Product.init(); // make sure the unique index on "id" exists
  const { deletedCount } = await Product.deleteMany({});
  await Product.insertMany(documents);

  const categories = await Product.distinct("category");
  console.log(
    `Replaced ${deletedCount} existing products with ${documents.length} ` +
      `(${categories.length} categories) in "${mongoose.connection.name}.products".`,
  );
} catch (error) {
  console.error(`Seeding failed: ${error.message}`);
  if (error.name === "MongooseServerSelectionError") {
    console.error(`Could not reach MongoDB at ${redact(config.mongoUri)}.`);
    console.error("Start MongoDB, or point MONGODB_URI (server/.env) at a running one.");
  }
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
