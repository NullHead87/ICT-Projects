import express from "express";
import {
  getAllAlbums,
  getAlbumById,
  getAlbumsByGenre,
  createAlbum,
  updateAlbum,
  deleteAlbum
} from "../controllers/albums.js";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

router.get("/", getAllAlbums);
router.get("/genre/:genre", getAlbumsByGenre);
router.get("/:id", getAlbumById);

router.post("/", authenticateToken, createAlbum);
router.put("/:id", authenticateToken, updateAlbum);
router.delete("/:id", authenticateToken, deleteAlbum);

export default router;