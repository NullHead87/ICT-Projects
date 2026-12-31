import "dotenv/config";
import { Sequelize } from "sequelize";

const { DATABASE_URL, DB_SSL } = process.env;

const sequelize = new Sequelize(DATABASE_URL, {
  // TLS is on by default. DB_SSL=false is meant for a database on the same machine.
  dialectOptions: DB_SSL === "false" ? {} : {
    ssl: {
      require: true,
      // Verify the server certificate unless explicitly disabled for a local test
      rejectUnauthorized: process.env.DB_SSL_VERIFY !== "false"
    }
  },
  logging: false
});

export default sequelize;