// Express recognises an error handler by its four arguments
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  const statusCode = err.statusCode || 500;
  // Do not leak internal details to the client on unexpected errors
  const message = statusCode < 500 ? err.message : "Internal Server Error";

  if (statusCode >= 500) {
    console.error("Unexpected error:", err);
  }

  res.status(statusCode).json({
    status: err.status || "error",
    error: message
  });
}