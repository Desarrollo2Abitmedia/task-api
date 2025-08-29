import { Router } from "express";
import {
  getComments,
  postComment,
  putComment,
  removeComment,
} from "./controller/comment.controller.js";
import { commentRequest, validateComment } from "./request/comment.request.js";

const router = Router();

router.get("/tasks/:taskId/comments", getComments);
router.post("/tasks/:taskId/comments", validateComment(commentRequest), postComment);
router.put("/tasks/:taskId/comments/:id", validateComment(commentRequest), putComment);
router.delete("/tasks/:taskId/comments/:id", removeComment);

export default router;
