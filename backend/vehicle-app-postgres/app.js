import "dotenv/config";
import "express-async-errors";
import express from "express";

const app = express();
const { PORT = 5001 } = process.env;

import sequelize from "./db/postgres.js";
import vehicles from "./routes/vehicles.js";
import users from "./routes/users.js";
import pages from "./routes/pages.js";
import errorHandler from "./middleware/errorhandler.js";

app.set("view engine", "pug");
app.set("views", "./views");

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use("/", pages);
app.use("/api/vehicles", vehicles);
app.use("/api/users", users);

app.use(errorHandler);

try {
  await sequelize.sync();
  app.listen(PORT, "127.0.0.1", () => {
    console.log(`Server running at http://127.0.0.1:${PORT}`);
  });
} catch {
  console.error("Check PostgreSQL availability, DATABASE_URL and DB_SSL.");
  process.exit(1);
}
