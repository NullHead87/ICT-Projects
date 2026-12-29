import jwt from "jsonwebtoken";
import User from "../models/user.js";
import AppError from "../utils/appError.js"; // H06T04

export async function registerUser(req, res, next) {
  try {
    const { name, email, password, password_confirmation } = req.body;

    if (!name || !email || !password || !password_confirmation) {
      throw new AppError(
        "Name, email, password and password_confirmation are required",
        400
      );
    }

    if (password !== password_confirmation) {
      throw new AppError("Passwords do not match", 400);
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() }).exec();

    if (existingUser) {
      throw new AppError("User with this email already exists", 400);
    }

    const newUser = await User.create({
      name,
      email,
      password
    });

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email
      }
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return next(new AppError(error.message, 400));
    }

    next(error);
  }
}

export async function getAllUsers(req, res, next) {
  try {
    const users = await User.find({}).select("name email createdAt").exec();
    res.json(users);
  } catch (error) {
    next(error);
  }
}

export async function loginUser(req, res, next) {
  try {
    const { email, password } = req.body;
    const jwtSecret = process.env.JWT_SECRET;

    if (!email || !password) {
      throw new AppError("Email and password are required", 400);
    }

    if (!jwtSecret) {
      throw new AppError("JWT_SECRET is missing from environment variables", 500);
    }

    const user = await User.findOne({ email: email.toLowerCase() }).exec();

    if (!user) {
      throw new AppError("Invalid email or password", 401);
    }

    const passwordMatches = await user.comparePassword(password);

    if (!passwordMatches) {
      throw new AppError("Invalid email or password", 401);
    }

    // H06T03
    const token = jwt.sign(
      {
        userId: user._id,
        email: user.email
      },
      jwtSecret,
      { expiresIn: "1h" }
    );

    res.json({
      message: "Login successful",
      token
    });
  } catch (error) {
    next(error);
  }
}