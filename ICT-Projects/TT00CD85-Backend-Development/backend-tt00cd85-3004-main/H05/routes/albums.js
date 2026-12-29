import express from "express";
import {
  getAllAlbums,
  getAlbumById,
  getAlbumsByGenre,
  createAlbum,
  updateAlbum,
  deleteAlbum
} from "../controllers/albums.js";

const router = express.Router();

router.get("/", getAllAlbums);
router.get("/genre/:genre", getAlbumsByGenre);
router.get("/:id", getAlbumById);
router.post("/", createAlbum);
router.put("/:id", updateAlbum);
router.delete("/:id", deleteAlbum);

export default router;