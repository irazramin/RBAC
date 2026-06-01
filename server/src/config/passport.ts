import passport from "passport";
import { Strategy as JwtStrategy, ExtractJwt } from "passport-jwt";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { env } from "./env.js";
import {
  findOrCreateUserFromGoogle,
  findUserByEmail,
  findUserById,
  toSafeUser,
  validatePassword,
} from "../services/user.service.js";
import type { JwtPayload } from "../types/jwt-payload.js";
import { cookieExtractor } from "../utils/cookie-extractor.js";

passport.use(
  new LocalStrategy(
    { usernameField: "email", passwordField: "password" },
    async (email, password, done) => {
      try {
        const user = await findUserByEmail(email);

        if (!user) {
          return done(null, false, { message: "Invalid email or password" });
        }

        const isValid = await validatePassword(user, password);

        if (!isValid) {
          return done(null, false, { message: "Invalid email or password" });
        }

        return done(null, toSafeUser(user));
      } catch (error) {
        return done(error);
      }
    },
  ),
);

passport.use(
  new JwtStrategy(
    {
      jwtFromRequest: ExtractJwt.fromExtractors([
        cookieExtractor,
        ExtractJwt.fromAuthHeaderAsBearerToken(),
      ]),
      secretOrKey: env.JWT_SECRET,
    },
    async (payload: JwtPayload, done) => {
      try {
        const user = await findUserById(payload.sub);

        if (!user) {
          return done(null, false);
        }

        return done(null, toSafeUser(user));
      } catch (error) {
        return done(error);
      }
    },
  ),
);

passport.use(
  new GoogleStrategy(
    {
      clientID: env.GOOGLE_CLIENT_ID,
      clientSecret: env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/api/v1/auth/google/callback",
    },
    async (_accessToken, _refreshToken, profile, done) => {
      try {
        const user = await findOrCreateUserFromGoogle(profile);

        if (!user) {
          return done(null, false, {
            message: "Google account has no verified email",
          });
        }

        return done(null, toSafeUser(user));
      } catch (error) {
        return done(error);
      }
    },
  ),
);

export default passport;
