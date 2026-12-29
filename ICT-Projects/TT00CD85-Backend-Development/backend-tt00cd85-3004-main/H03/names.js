import "dotenv/config";
import mongoose from "mongoose";
import yargs from "yargs";
import { hideBin } from "yargs/helpers";

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("Virhe: MONGO_URI puuttuu. Lisää se .env-tiedostoon");
  process.exit(1);
}

const nameSchema = new mongoose.Schema({
  firstname: String,
  lastname: String
});

const Name = mongoose.model("Name", nameSchema);

async function connect() {
  await mongoose.connect(MONGO_URI);
  console.log("Connected to MongoDB");
}

async function listNames() {
  const names = await Name.find({}).exec();

  if (names.length === 0) {
    console.log("No names found.");
    return;
  }

  console.log("Names in database:");
  names.forEach((name) => {
    console.log(`${name.firstname} ${name.lastname}`);
  });
}

async function addName(firstname, lastname) {
  const newName = await Name.create({ firstname, lastname });
  console.log(`Added: ${newName.firstname} ${newName.lastname}`);
}

async function main() {
  await connect();

  const argv = yargs(hideBin(process.argv))
    .command("<fname> <lname>", "Add a new name")
    .help()
    .parse();

  try {
    const [firstname, lastname] = argv._;

    if (firstname && lastname) {
      await addName(String(firstname), String(lastname));
    } else {
      await listNames();
    }
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB");
  }
}

main().catch((err) => {
  console.error("Virhe:", err.message ?? err);
  process.exitCode = 1;
});