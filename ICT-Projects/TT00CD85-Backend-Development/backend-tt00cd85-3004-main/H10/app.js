import "dotenv/config";
import "express-async-errors";
import express from "express";

const app = express();
const { PORT } = process.env;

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

const eraseDatabaseOnSync = process.env.ERASE === "true";

sequelize.sync({ force: eraseDatabaseOnSync }).then(() => {
  app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}...`);
  });
});