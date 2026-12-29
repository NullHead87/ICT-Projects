import express from "express";
import fs from "fs/promises";

const app = express();
const PORT = 3000;

app.use(express.json());

const ALBUMS_FILE = "./data/albums.json";

async function loadAlbums() {
  const data = await fs.readFile(ALBUMS_FILE, "utf8");
  return JSON.parse(data).albums;
}

async function saveAlbums(albums) {
  const data = { albums };
  await fs.writeFile(ALBUMS_FILE, JSON.stringify(data, null, 2), "utf8");
}

// GET all albums
app.get("/albums", async (req, res) => {
  try {
    const albums = await loadAlbums();
    res.json(albums);
  } catch (error) {
    res.status(500).json({ error: "Failed to load albums" });
  }
});

// GET single album by ID
app.get("/albums/:id", async (req, res) => {
  try {
    const albums = await loadAlbums();
    const albumId = parseInt(req.params.id);
    const album = albums.find((a) => a.id === albumId);

    if (!album) {
      return res.status(404).json({ error: "Album not found" });
    }

    res.json(album);
  } catch (error) {
    res.status(500).json({ error: "Failed to load album" });
  }
});

// POST new album
app.post("/albums", async (req, res) => {
  try {
    const { title, artist, year, genre } = req.body;

    if (!title || !artist || !year || !genre) {
      return res.status(400).json({
        error: "Title, artist, year and genre are required"
      });
    }

    const albums = await loadAlbums();

    const newAlbum = {
      id: albums.length > 0 ? Math.max(...albums.map((a) => a.id)) + 1 : 1,
      title,
      artist,
      year,
      genre
    };

    albums.push(newAlbum);
    await saveAlbums(albums);

    res.status(201).json(newAlbum);
  } catch (error) {
    res.status(500).json({ error: "Failed to create album" });
  }
});

// PUT update album
app.put("/albums/:id", async (req, res) => {
  try {
    const albumId = parseInt(req.params.id);
    const { title, artist, year, genre } = req.body;

    const albums = await loadAlbums();
    const albumIndex = albums.findIndex((a) => a.id === albumId);

    if (albumIndex === -1) {
      return res.status(404).json({ error: "Album not found" });
    }

    albums[albumIndex] = {
      ...albums[albumIndex],
      title,
      artist,
      year,
      genre
    };

    await saveAlbums(albums);
    res.json(albums[albumIndex]);
  } catch (error) {
    res.status(500).json({ error: "Failed to update album" });
  }
});

// DELETE album
app.delete("/albums/:id", async (req, res) => {
  try {
    const albumId = parseInt(req.params.id);
    const albums = await loadAlbums();
    const album = albums.find((a) => a.id === albumId);

    if (!album) {
      return res.status(404).json({ error: "Album not found" });
    }

    const updatedAlbums = albums.filter((a) => a.id !== albumId);
    await saveAlbums(updatedAlbums);

    res.json({ message: "Album deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete album" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});