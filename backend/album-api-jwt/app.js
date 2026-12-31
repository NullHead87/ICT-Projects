import express from "express";
import albumRoutes from "./routes/albums.js";
import userRoutes from "./routes/users.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("<h1>Album API is running</h1><p>Use /albums, /register, /login and /users</p>");
});

app.use("/", userRoutes);
app.use("/albums", albumRoutes);

// The error handler must be registered last
app.use(errorHandler);

export default app;
