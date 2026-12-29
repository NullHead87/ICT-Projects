import express from "express";
import { registerUser, getAllUsers, loginUser } from "../controllers/users.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/users", getAllUsers);

export default router;