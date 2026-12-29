import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import User from "../models/user.js";

// H07T01 – local strategy käyttäjän kirjautumiseen username + password
passport.use(
  new LocalStrategy(async (username, password, done) => {
    try {
      const user = await User.findOne({ username }).exec();

      if (!user) {
        return done(null, false, { message: "Invalid username or password" });
      }

      const passwordMatches = await user.comparePassword(password);

      if (!passwordMatches) {
        return done(null, false, { message: "Invalid username or password" });
      }

      return done(null, user);
    } catch (error) {
      return done(error);
    }
  })
);

// H07T01 – mitä tallennetaan sessioon
passport.serializeUser((user, done) => {
  done(null, user.id);
});

// H07T01 – miten käyttäjä haetaan sessiosta takaisin
passport.deserializeUser(async (id, done) => {
  try {
    const user = await User.findById(id).exec();
    done(null, user);
  } catch (error) {
    done(error);
  }
});

export default passport;