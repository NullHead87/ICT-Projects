import express from "express";
import {
  showHome,
  getAllAlbums,
  showAddAlbumForm,
  createAlbum
} from "../controllers/albums.js";
import { ensureAuthenticated, ensureAdmin } from "../middleware/auth.js";

const router = express.Router();

router.get("/", showHome);
router.get("/albums", getAllAlbums);

// Any signed-in user may open the form
router.get("/albums/add", ensureAuthenticated, showAddAlbumForm);

// Only administrators may add albums
router.post("/albums", ensureAdmin, createAlbum);

export default router;