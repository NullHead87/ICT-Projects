import Album from "../models/album.js";

export function showHome(req, res) {
  res.render("index", { user: req.user });
}

export async function getAllAlbums(req, res) {
  try {
    const albums = await Album.find({}).exec();
    res.json(albums);
  } catch (error) {
    console.error("getAllAlbums error:", error);
    res.status(500).json({ error: "Failed to fetch albums" });
  }
}

export function showAddAlbumForm(req, res) {
  res.render("add-album", { user: req.user });
}

export async function createAlbum(req, res) {
  try {
    const { artist, title, year, genre, tracks } = req.body;

    const album = await Album.create({
      artist,
      title,
      year,
      genre,
      tracks
    });

    res.json(album);
  } catch (error) {
    console.error("createAlbum error:", error);
    res.status(500).json({ error: "Failed to create album" });
  }
}