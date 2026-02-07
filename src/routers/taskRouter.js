import express from "express";
import { authMiddleware } from "../middlewares/authMiddleware.js";
import {
  addTask,
  deleteTask,
  updateTask,
  getUserTask,
} from "../controllers/taskControllers.js";
const router = express.Router();

router.use(authMiddleware);

router.post("/", addTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);
router.get("/", getUserTask);

export default router;
