import {
  create,
  updateByIdAndUserId,
  getAll,
  getById,
  deleteByIdAndUserId,
} from "../service/task.service.js";

export const createTask = async (req, res) => {
  try {
    const task = req.body;
    const createdTask = await create({ ...task, userId: req.user.id });
    res
      .status(201)
      .json({ message: "Task created successfully", task: createdTask });
  } catch (error) {
    return res.status(400).json({ error: error?.meta?.cause || error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const findTask = await updateByIdAndUserId(id, userId, req.body);
    return res.status(200).json({ message: "Task updated", task: findTask });
  } catch (error) {
    return res.status(400).json({ error: error?.meta?.cause || error.message });
  }
};

export const getAllTasks = async (req, res) => {
  try {
    const { title } = req.query;
    const tasks = await getAll(title);
    res.status(200).json({ tasks });
  } catch (error) {
    return res.status(400).json({ error: error?.meta?.cause || error.message });
  }
};

export const getTask = async (req, res) => {
  try {
    const { id } = req.params;
    const task = await getById(id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    return res.status(200).json({ task });
  } catch (error) {
    return res.status(400).json({ error: error?.meta?.cause || error.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const task = await getById(id);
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
