import {
  createTask,
  updateTask,
  getAllTasks,
  getTaskById,
  deleteTask,
} from "../service/task.service.js";

export const postTask = async (req, res) => {
  try {
    const task = req.body;
    const createdTask = await createTask({ ...task, userId: req.user.id });
    res
      .status(201)
      .json({ message: "Task created successfully", task: createdTask });
  } catch (error) {
    return res.status(400).json({ error: error?.meta?.cause || error.message });
  }
};

export const putTask = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const findTask = await getTaskById(id);
    if (!findTask) return res.status(404).json({ message: "Task not found" });
    if (findTask.userId !== userId)
      return res
        .status(403)
        .json({ message: "You can only update your own tasks" });
    const updatedTask = await updateTask(id, userId, req.body);
    return res.status(200).json({ message: "Task updated", task: updatedTask });
  } catch (error) {
    return res.status(400).json({ error: error?.meta?.cause || error.message });
  }
};

export const getTasks = async (req, res) => {
  try {
    const { title } = req.query;
    const params = {};
    if (title) {
      params.title = {
        contains: title,
      };
    }
    const tasks = await getAllTasks(params);
    res
      .status(200)
      .json({ message: "Tasks retrieved successfully", data: tasks });
  } catch (error) {
    return res.status(400).json({ error: error?.meta?.cause || error.message });
  }
};

export const getTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await getTaskById(id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    return res
      .status(200)
      .json({ message: "Task retrieved successfully", data: task });
  } catch (error) {
    return res.status(400).json({ error: error?.meta?.cause || error.message });
  }
};

export const removeTask = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const task = await getTaskById(id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    if (task.userId !== userId)
      return res
        .status(403)
        .json({ message: "You can only delete your own tasks" });
    await deleteByIdAndUserId(id, userId);
    return res.status(204).json();
  } catch (error) {
    return res.status(400).json({ error: error?.meta?.cause || error.message });
  }
};
