import { z } from "zod";

const updateTaskRequest = z.object({
  title: z.string().min(2).max(100).optional(),
  description: z.string().min(5).max(500).optional(),
  completed: z.boolean(),
});

const updateTaskValidate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    return res.status(400).json(JSON.parse(error.message));
  }
};

export { updateTaskRequest, updateTaskValidate };
