import express from "express";
import albumRoutes from "./routes/albums.js";

const app = express();
const PORT = 3000;

app.use(express.json());

const requestLogger = (req, res, next) => {
  const timestamp = new Date().toISOString();
  console.log(`${timestamp} - ${req.method} ${req.url}`);
  next();
};

app.use(requestLogger);

// Palvelee public-kansion tiedostot
app.use(express.static("public"));

app.use("/albums", albumRoutes);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});