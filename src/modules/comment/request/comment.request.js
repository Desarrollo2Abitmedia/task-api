import { z } from "zod";

const commentRequest = z.object({
  content: z
    .string()
    .min(2, "Content is required")
    .max(1000, "Content must be less than 1000 characters"),
});

const validateComment = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    console.log(error);
    return res.status(400).json(JSON.parse(error.message));
  }
};

export { commentRequest, validateComment };
