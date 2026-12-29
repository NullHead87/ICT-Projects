export function errorHandler(err, req, res, next) {
  console.error("Error handler caught:", err);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  res.status(statusCode).json({
    status: err.status || "error",
    error: message
  });
}