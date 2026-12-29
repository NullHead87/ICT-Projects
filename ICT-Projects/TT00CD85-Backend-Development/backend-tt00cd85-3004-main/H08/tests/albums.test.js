import "dotenv/config";
import { beforeAll, afterAll, beforeEach, describe, expect, it } from "vitest";
import mongoose from "mongoose";
import request from "supertest";
import app from "../app.js";
import Album from "../models/album.js";

const testAlbums = [
  {
    artist: "Metallica",
    title: "Master of Puppets",
    year: 1986,
    genre: "Metal",
    trackCount: 8
  },
  {
    artist: "Pink Floyd",
    title: "The Wall",
    year: 1979,
    genre: "Rock",
    trackCount: 26
  },
  {
    artist: "Daft Punk",
    title: "Discovery",
    year: 2001,
    genre: "Electronic",
    trackCount: 14
  }
];

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);
});

beforeEach(async () => {
  await Album.deleteMany({});
  await Album.insertMany(testAlbums);
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe("GET /api/albums", () => {
  it("should return the exact number of albums in the test database", async () => {
    const response = await request(app).get("/api/albums");

    expect(response.status).toBe(200);
    expect(response.body.length).toBe(testAlbums.length);
  });
});

describe("POST /api/albums", () => {
  it("should add a new album and increase album count by one", async () => {
    const newAlbum = {
      artist: "Nirvana",
      title: "Nevermind",
      year: 1991,
      genre: "Rock",
      trackCount: 12
    };

    const response = await request(app)
      .post("/api/albums")
      .send(newAlbum);

    expect(response.status).toBe(201);
    expect(response.body.artist).toBe(newAlbum.artist);
    expect(response.body.title).toBe(newAlbum.title);
    expect(response.body.year).toBe(newAlbum.year);
    expect(response.body.genre).toBe(newAlbum.genre);
    expect(response.body.trackCount).toBe(newAlbum.trackCount);

    const albumsInDb = await Album.find({});
    expect(albumsInDb.length).toBe(testAlbums.length + 1);

    const addedAlbum = albumsInDb.find(
      (album) =>
        album.artist === newAlbum.artist &&
        album.title === newAlbum.title
    );

    expect(addedAlbum).toBeDefined();
    expect(addedAlbum.year).toBe(newAlbum.year);
    expect(addedAlbum.genre).toBe(newAlbum.genre);
    expect(addedAlbum.trackCount).toBe(newAlbum.trackCount);
  });
});