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

    res.json({
      ...album.toJSON(),
      isClassic: album.isClassic()
    });
  } catch (error) {
    console.error("getAlbumById error:", error);
    res.status(500).json({ error: "Failed to fetch album" });
  }
}

export async function getAlbumsByGenre(req, res) {
  try {
    const albums = await Album.findByGenre(req.params.genre);
    res.json(albums);
  } catch (error) {
    console.error("getAlbumsByGenre error:", error);
    res.status(500).json({ error: "Failed to fetch albums by genre" });
  }
}

export async function createAlbum(req, res) {
  try {
    const { artist, title, trackCount, year, genre } = req.body;

    const newAlbum = await Album.create({
      artist,
      title,
      trackCount,
      year,
      genre
    });

    res.status(201).json({
      ...newAlbum.toJSON(),
      isClassic: newAlbum.isClassic()
    });
  } catch (error) {
    console.error("createAlbum error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }

    res.status(500).json({ error: "Failed to create album" });
  }
}

export async function updateAlbum(req, res) {
  try {
    const album = await Album.findById(req.params.id).exec();

    if (!album) {
      return res.status(404).json({ error: "Album not found" });
    }

    album.artist = req.body.artist;
    album.title = req.body.title;
    album.trackCount = req.body.trackCount;
    album.year = req.body.year;
    album.genre = req.body.genre;

    const savedAlbum = await album.save();

    res.json({
      ...savedAlbum.toJSON(),
      isClassic: savedAlbum.isClassic()
    });
  } catch (error) {
    console.error("updateAlbum error:", error);

    if (error.name === "ValidationError") {
      return res.status(400).json({ error: error.message });
    }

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