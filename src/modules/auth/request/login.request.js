import { z } from "zod";

const loginRequest = z.object({
  email: z.email(),
  password: z.string().min(6).max(100),
});

const loginValidate = (schema) => (req, res, next) => {
  try {
    schema.parse(req.body);
    next();
  } catch (error) {
    return res.status(400).json(JSON.parse(error.message));
  }
};

export { loginValidate, loginRequest };
