import "dotenv/config";
import mongoose from "mongoose";
import app from "./app.js";

const PORT = process.env.PORT || 3000;
const { MONGO_URI, JWT_SECRET } = process.env;

if (!/^mongodb(?:\+srv)?:\/\//.test(MONGO_URI ?? "") || (JWT_SECRET?.trim().length ?? 0) < 32) {
  console.error("Set MONGO_URI and a random JWT_SECRET of at least 32 characters in .env");
  process.exit(1);
}

try {
  await mongoose.connect(MONGO_URI);
  app.listen(PORT, "127.0.0.1", () => console.log(`Server running at http://127.0.0.1:${PORT}`));
} catch {
  console.error("Check MongoDB availability and MONGO_URI.");
  process.exit(1);
}
