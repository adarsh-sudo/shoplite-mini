export function notFound(req, res) {
  res.status(404).json({ message: "Route not found" });
}

// Express 5 sends errors thrown or rejected inside async handlers here. The
// four-argument signature is what marks it as the error handler.
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  console.error(err);
  res.status(500).json({ message: "Something went wrong on the server" });
}
