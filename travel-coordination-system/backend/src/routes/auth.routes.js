import { Router } from "express";
import passport from "passport";
import { env } from "../config/env.js";
import { register, login, me } from "../controllers/auth.controller.js";
import { registerValidator, loginValidator } from "../validators/auth.validators.js";
import { validate } from "../middlewares/validate.middleware.js";
import { requireAuth } from "../middlewares/auth.middleware.js";
import { signToken } from "../utils/token.js";

const router = Router();

// local auth
router.post("/register", registerValidator, validate, register);
router.post("/login", loginValidator, validate, login);
router.get("/me", requireAuth, me);

// google auth
router.get("/google", passport.authenticate("google", { scope: ["profile", "email"] }));

router.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: `${env.CLIENT_URL}/login` }),
  (req, res) => {
    const user = req.user;
    const token = signToken({ id: user._id, role: user.role });

    // redirect to frontend callback route with token
    res.redirect(`${env.CLIENT_URL}/auth/google/callback?token=${token}`);
  }
);

export default router;
