import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import albumRoutes from "./routes/albums.js";
import userRoutes from "./routes/users.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("MONGO_URI puuttuu .env-tiedostosta");
  process.exit(1);
}

app.use(express.json());

app.get("/", (req, res) => {
  res.send("<h1>H06 Album API is running</h1><p>Use /albums, /register, /login and /users</p>");
});

app.use("/", userRoutes);
app.use("/albums", albumRoutes);

// Error handler viimeiseksi
app.use(errorHandler);

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection error:", error.message);
  });