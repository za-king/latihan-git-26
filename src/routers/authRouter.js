import express from "express";
import {
  getAllUser,
  login,
  register,
  getMe,
} from "../controllers/authControllers.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";
const router = express.Router();

router.post("/login", login);
router.post("/register", register);
router.get("/getAll", authMiddleware, getAllUser);
router.get("/me", getMe);

export default router;
