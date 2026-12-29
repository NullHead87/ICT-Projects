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

// H07T01 – vain kirjautuneet saavat nähdä lomakkeen
router.get("/albums/add", ensureAuthenticated, showAddAlbumForm);

// H07T01 – vain kirjautuneet saavat lisätä albumin
router.post("/albums", ensureAdmin, createAlbum);

export default router;