import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import session from "express-session";
import MongoStore from "connect-mongo";
import passport from "./config/passport.js";
import userRoutes from "./routes/users.js";
import albumRoutes from "./routes/albums.js";

const app = express();

if (process.env.NODE_ENV === "production") {
  // Needed for secure cookies behind a TLS-terminating proxy
  app.set("trust proxy", 1);
}

const PORT = process.env.PORT || 3001;
const MONGO_URI = process.env.MONGO_URI;
const SESSION_SECRET = process.env.SESSION_SECRET;

if (!/^mongodb(?:\+srv)?:\/\//.test(MONGO_URI ?? "") || (SESSION_SECRET?.trim().length ?? 0) < 32) {
  console.error("Set MONGO_URI and a random SESSION_SECRET of at least 32 characters in .env");
  process.exit(1);
}

try {
  await mongoose.connect(MONGO_URI);
} catch {
  console.error("Check MongoDB availability and MONGO_URI.");
  process.exit(1);
}

app.set("view engine", "pug");
app.set("views", "./views");

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use(
  session({
    secret: SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production"
    },
    store: MongoStore.create({
      client: mongoose.connection.getClient()
    })
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use((req, res, next) => {
  res.locals.user = req.user;
  next();
});

app.use("/", userRoutes);
app.use("/", albumRoutes);

app.listen(PORT, "127.0.0.1", () => {
  console.log(`Server running at http://127.0.0.1:${PORT}`);
});
