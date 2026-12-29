import "dotenv/config";
import mongoose from "mongoose";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

import { typeDefs } from "./schema/typeDefs.js";
import { resolvers } from "./resolvers/resolvers.js";

const MONGO_URI = process.env.MONGO_URI;
const PORT = Number(process.env.PORT) || 4000;

if (!MONGO_URI) {
  console.error("MONGO_URI puuttuu .env-tiedostosta");
  process.exit(1);
}

await mongoose.connect(MONGO_URI);
console.log("Connected to MongoDB");

const server = new ApolloServer({
  typeDefs,
  resolvers
});

const { url } = await startStandaloneServer(server, {
  listen: { port: PORT }
});

console.log(`GraphQL server ready at ${url}`);