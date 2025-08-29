import express from "express";
import {
  postTask,
  putTask,
  getTasks,
  getTask,
  removeTask,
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

router.post("/", createTaskValidate(createTaskRequest), postTask);
router.put("/:id", updateTaskValidate(updateTaskRequest), putTask);
router.get("/", getTasks);
router.get("/:id", getTask);
router.delete("/:id", removeTask);

export default router;
