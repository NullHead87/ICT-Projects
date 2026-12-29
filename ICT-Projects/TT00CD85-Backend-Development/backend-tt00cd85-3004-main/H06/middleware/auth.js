import jwt from "jsonwebtoken";
import AppError from "../utils/appError.js";

export function authenticateToken(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    const jwtSecret = process.env.JWT_SECRET;

    // H06T03 – check Authorization header
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return next(new AppError("Authorization token missing or invalid", 401));
    }

    if (!jwtSecret) {
      return next(new AppError("JWT_SECRET is missing from environment variables", 500));
    }

    const token = authHeader.split(" ")[1];

    // H06T03 – verify JWT token
    const decoded = jwt.verify(token, jwtSecret);

    req.user = decoded;
    next();
  } catch (error) {
    // H06T03 – invalid token handling
    return next(new AppError("Invalid or expired token", 401));
  }
}