import fs from "fs/promises";

const ALBUMS_FILE = "./data/albums.json";

async function loadAlbums() {
  const data = await fs.readFile(ALBUMS_FILE, "utf8");
  return JSON.parse(data).albums;
}

async function saveAlbums(albums) {
  const data = { albums };
  await fs.writeFile(ALBUMS_FILE, JSON.stringify(data, null, 2), "utf8");
}

export async function getAllAlbums(req, res) {
  try {
    const albums = await loadAlbums();
    res.json(albums);
  } catch (error) {
    console.error("getAllAlbums error:", error);
    res.status(500).json({ error: "Failed to load albums" });
  }
}

export async function getAlbumById(req, res) {
  try {
    const albumId = parseInt(req.params.id);
    const albums = await loadAlbums();
    const album = albums.find((a) => a.id === albumId);

    if (!album) {
      return res.status(404).json({ error: "Album not found" });
    }

    res.json(album);
  } catch (error) {
    console.error("getAlbumById error:", error);
    res.status(500).json({ error: "Failed to load album" });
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
    console.error("createAlbum error:", error);
    res.status(500).json({ error: "Failed to create album" });
  }
}

export async function updateAlbum(req, res) {
  try {
    const albumId = parseInt(req.params.id);
    const { title, artist, year, genre } = req.body;

    const albums = await loadAlbums();
    const albumIndex = albums.findIndex((a) => a.id === albumId);

    if (albumIndex === -1) {
      return res.status(404).json({ error: "Album not found" });
    }

    if (!title || !artist || !year || !genre) {
      return res.status(400).json({
        error: "Title, artist, year and genre are required"
      });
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
    console.error("updateAlbum error:", error);
    res.status(500).json({ error: "Failed to update album" });
  }
}

export async function deleteAlbum(req, res) {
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
    console.error("deleteAlbum error:", error);
    res.status(500).json({ error: "Failed to delete album" });
  }
}