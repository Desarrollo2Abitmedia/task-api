import { int } from "zod";
import {
  getAllComments,
  getCommentById,
  createComment,
  updateComment,
  deleteComment,
} from "../service/comment.service.js";

// List comments by taskId (query param or route param)
export const getComments = async (req, res) => {
  try {
    const { taskId } = req.params;
    console.log(taskId);
    if (!taskId) return res.status(400).json({ error: "taskId is required" });
    const comments = await getAllComments(taskId);
    res.json({
      message: "Comments retrieved successfully",
      data: comments,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const postComment = async (req, res) => {
  try {
    const comment = await createComment({
      ...req.body,
      taskId: parseInt(req.params.taskId),
      userId: parseInt(req.user.id),
    });
    res.status(201).json({
      message: "Comment created successfully",
      data: comment,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const putComment = async (req, res) => {
  try {
    const comment = await getCommentById(req.params.id);
    if (!comment) return res.status(404).json({ error: "Comment not found" });
    if (comment.userId !== req.user.id) {
      return res
        .status(403)
        .json({ error: "You can only edit your own comments" });
    }
    const updated = await updateComment(req.params.id, req.body);
    res.json({
      message: "Comment updated successfully",
      data: updated,
    });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const removeComment = async (req, res) => {
  try {
    const comment = await getCommentById(req.params.id);
    if (!comment) return res.status(404).json({ error: "Comment not found" });
    if (comment.userId !== req.user.id) {
      return res
        .status(403)
        .json({ error: "You can only delete your own comments" });
    }
    await deleteComment(req.params.id);
    res.status(204).json();
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
