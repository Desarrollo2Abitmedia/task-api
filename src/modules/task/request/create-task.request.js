import { z } from "zod";

const createTaskRequest = z.object({
  title: z.string().min(2).max(100),
  description: z.string().min(5).max(500),
});

const createTaskValidate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    return res.status(400).json(JSON.parse(error.message));
  }
};

export { createTaskRequest, createTaskValidate };
