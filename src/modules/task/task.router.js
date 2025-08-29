import express from "express";
import {
  createTask,
  updateTask,
  getAllTasks,
  getTask,
  deleteTask,
} from "./controller/task.controller.js";
import {
  createTaskRequest,
  createTaskValidate,
} from "./request/create-task.request.js";
import {
  updateTaskRequest,
  updateTaskValidate,
} from "./request/update-task.request.js";

const router = express.Router();

router.post("/", createTaskValidate(createTaskRequest), createTask);
router.put("/:id", updateTaskValidate(updateTaskRequest), updateTask);
router.get("/", getAllTasks);
router.get("/:id", getTask);
router.delete("/:id", deleteTask);

export default router;
