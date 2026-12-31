import express from "express";
import { authenticateToken } from "../middleware/auth.js";
import { registerUser, getAllUsers, loginUser } from "../controllers/users.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/users", authenticateToken, getAllUsers);

export default router;