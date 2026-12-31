// Usage: npm run make-admin -- <username>
// Administrators are created on the server, never through the public form.
import "dotenv/config";
import mongoose from "mongoose";
import User from "../models/user.js";

const username = process.argv[2];

if (!username) {
  console.error("Usage: npm run make-admin -- <username>");
  process.exit(1);
}

await mongoose.connect(process.env.MONGO_URI);
const result = await User.updateOne({ username }, { role: "admin" });
console.log(result.matchedCount ? `${username} is now an administrator` : "User not found");
await mongoose.disconnect();
