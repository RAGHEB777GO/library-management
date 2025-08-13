import express from "express";
import { registerUser, loginUser, getProfile } from "../controllers/user.controller.js";
import { validate } from "../middleware/validation.js";
import { registerValidation, loginValidation } from "../validation/user.validation.js";
import { protect } from "../middleware/auth.js";
import rateLimit from "express-rate-limit";

const router = express.Router();

// ===== Rate Limiter Login =====
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 5,
  message: "Too many login attempts, please try again later."
});

// ===== Routes =====
router.post("/register", validate(registerValidation), registerUser);
router.post("/login", loginLimiter, validate(loginValidation), loginUser);
router.get("/profile", protect, getProfile);

export default router;
