import passport from "passport";
import User from "../models/user.js";

export function showRegisterForm(req, res) {
  res.render("register");
}

export async function registerUser(req, res) {
  try {
    // "role" is deliberately not read from the request: every new account is a
    // normal user. Accepting it would let anyone register as an administrator.
    const { name, username, email, password } = req.body;

    if (!name || !username || !email || !password) {
      return res.status(400).send("All fields are required");
    }

    const existingUser = await User.findOne({
      $or: [{ email: email.toLowerCase() }, { username }]
    }).exec();

    if (existingUser) {
      return res.status(400).send("User already exists");
    }

    await User.create({
      name,
      username,
      email,
      password,
      role: "user"
    });

    res.redirect("/login");
  } catch (error) {
    console.error("registerUser error:", error);
    res.status(500).send("Failed to register user");
  }
}

export function showLoginForm(req, res) {
  res.render("login");
}

export function loginUser(req, res, next) {
  passport.authenticate("local", {
    successRedirect: "/",
    failureRedirect: "/login"
  })(req, res, next);
}

export function logoutUser(req, res, next) {
  req.logout(function (error) {
    if (error) {
      return next(error);
    }

    req.session.destroy(() => {
      res.redirect("/login");
    });
  });
}