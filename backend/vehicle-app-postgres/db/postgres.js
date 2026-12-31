import "dotenv/config";
import { Sequelize } from "sequelize";

const { DATABASE_URL, DB_SSL = "true" } = process.env;
let url;
try {
  url = new URL(DATABASE_URL);
  if (!["postgres:", "postgresql:"].includes(url.protocol) ||
      url.pathname.length < 2 || url.search || url.hash) throw new Error();
} catch {
  throw new Error("Set DATABASE_URL to a PostgreSQL test database URL without query parameters.");
}

const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
if (DB_SSL !== "true" && !(local && DB_SSL === "false")) {
  throw new Error("DB_SSL must be true unless PostgreSQL runs on localhost.");
}

export default new Sequelize(DATABASE_URL, {
  dialectOptions: DB_SSL === "true" ? { ssl: { require: true, rejectUnauthorized: true } } : {},
  logging: false
});
