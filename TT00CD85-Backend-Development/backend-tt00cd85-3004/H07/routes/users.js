import express from "express";
import {
  showRegisterForm,
  registerUser,
  showLoginForm,
  loginUser,
  logoutUser
} from "../controllers/users.js";

const router = express.Router();

router.get("/register", showRegisterForm);
router.post("/register", registerUser);

router.get("/login", showLoginForm);
router.post("/login", loginUser);

router.get("/logout", logoutUser);

export default router;