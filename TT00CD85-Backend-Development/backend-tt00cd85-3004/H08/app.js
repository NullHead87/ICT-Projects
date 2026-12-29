import express from "express";
import albumRoutes from "./routes/albums.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("<h1>H08 Album API is running</h1><p>Use /api/albums</p>");
});

// H08 – käytetään /api/albums reittiä testeissä
app.use("/api/albums", albumRoutes);

export default app;