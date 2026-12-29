import Album from "../models/album.js";

export async function getAllAlbums(req, res) {
  try {
    const albums = await Album.find({}).exec();
    res.json(albums);
  } catch (error) {
    console.error("getAllAlbums error:", error);
    res.status(500).json({ error: "Failed to fetch albums" });
  }
}

export async function getAlbumById(req, res) {
  try {
    const album = await Album.findById(req.params.id).exec();

    if (!album) {
      return res.status(404).json({ error: "Album not found" });
    }

    res.json(album);
  } catch (error) {
    console.error("getAlbumById error:", error);
    res.status(500).json({ error: "Failed to fetch album" });
  }
}

export async function createAlbum(req, res) {
  try {
    const { title, artist, year, genre } = req.body;

    if (!title || !artist || !year || !genre) {
      return res.status(400).json({
        error: "Title, artist, year and genre are required"
      });
    }

    const newAlbum = await Album.create({
      title,
      artist,
      year,
      genre
    });

    res.status(201).json(newAlbum);
  } catch (error) {
    console.error("createAlbum error:", error);
    res.status(500).json({ error: "Failed to create album" });
  }
}

export async function updateAlbum(req, res) {
  try {
    const { title, artist, year, genre } = req.body;

    if (!title || !artist || !year || !genre) {
      return res.status(400).json({
        error: "Title, artist, year and genre are required"
      });
    }

    const updatedAlbum = await Album.findByIdAndUpdate(
      req.params.id,
      { title, artist, year, genre },
      { new: true, runValidators: true }
    ).exec();

    if (!updatedAlbum) {
      return res.status(404).json({ error: "Album not found" });
    }

    res.json(updatedAlbum);
  } catch (error) {
    console.error("updateAlbum error:", error);
    res.status(500).json({ error: "Failed to update album" });
  }
}

export async function deleteAlbum(req, res) {
  try {
    const deletedAlbum = await Album.findByIdAndDelete(req.params.id).exec();

    if (!deletedAlbum) {
      return res.status(404).json({ error: "Album not found" });
    }

    res.json({ message: "Album deleted successfully" });
  } catch (error) {
    console.error("deleteAlbum error:", error);
    res.status(500).json({ error: "Failed to delete album" });
  }
}