import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import request from "supertest";
import app from "../app.js";
import Album from "../models/album.js";
import User from "../models/user.js";

const testAlbums = [
  { artist: "Metallica", title: "Master of Puppets", year: 1986, genre: "Metal", trackCount: 8 },
  { artist: "Pink Floyd", title: "The Wall", year: 1979, genre: "Rock", trackCount: 26 },
  { artist: "Daft Punk", title: "Discovery", year: 2001, genre: "Electronic", trackCount: 14 }
];
const newAlbum = { artist: "Nirvana", title: "Nevermind", year: 1991, genre: "Rock", trackCount: 12 };
const user = {
  name: "Test User",
  email: "test@example.com",
  password: "test-password",
  password_confirmation: "test-password"
};

let mongo;

async function getToken() {
  await request(app).post("/register").send(user);
  const res = await request(app).post("/login").send({ email: user.email, password: user.password });
  return res.body.token;
}

beforeAll(async () => {
  process.env.JWT_SECRET = "test-only-secret";
  // Tests connect over loopback TCP only. Some containers disallow Unix sockets.
  mongo = await MongoMemoryServer.create({
    instance: { args: process.platform === "win32" ? [] : ["--nounixsocket"] }
  });
  await mongoose.connect(mongo.getUri());
}, 120000);

beforeEach(async () => {
  await Promise.all([Album.deleteMany({}), User.deleteMany({})]);
  await Album.insertMany(testAlbums);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongo?.stop();
});

describe("albums", () => {
  it("lists all albums without authentication", async () => {
    const res = await request(app).get("/albums");
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(testAlbums.length);
  });

  it("rejects a write without a token", async () => {
    const res = await request(app).post("/albums").send(newAlbum);
    expect(res.status).toBe(401);
    expect(await Album.countDocuments()).toBe(testAlbums.length);
  });

  it("rejects a write with an invalid token", async () => {
    const res = await request(app).post("/albums").set("Authorization", "Bearer not-a-token").send(newAlbum);
    expect(res.status).toBe(401);
  });

  it("creates an album with a valid token", async () => {
    const token = await getToken();
    const res = await request(app).post("/albums").set("Authorization", `Bearer ${token}`).send(newAlbum);
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject(newAlbum);
    expect(await Album.countDocuments()).toBe(testAlbums.length + 1);
  });

  it("treats regex characters in a search as plain text", async () => {
    const res = await request(app).get("/albums").query({ search: ".*" });
    expect(res.status).toBe(200);
    expect(res.body.data).toHaveLength(0);
  });
});

describe("users", () => {
  it("never returns or stores the plain password", async () => {
    const res = await request(app).post("/register").send(user);
    expect(res.status).toBe(201);
    expect(JSON.stringify(res.body)).not.toContain(user.password);
    const saved = await User.findOne({ email: user.email });
    expect(saved.password).not.toBe(user.password);
  });

  it("rejects a wrong password", async () => {
    await request(app).post("/register").send(user);
    const res = await request(app).post("/login").send({ email: user.email, password: "wrong" });
    expect(res.status).toBe(401);
  });

  it("requires a token to list users", async () => {
    expect((await request(app).get("/users")).status).toBe(401);
    const token = await getToken();
    const res = await request(app).get("/users").set("Authorization", `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body[0].password).toBeUndefined();
  });
});
