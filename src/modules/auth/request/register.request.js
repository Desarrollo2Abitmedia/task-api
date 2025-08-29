import { z } from "zod";

const registerRequest = z.object({
  email: z.email(),
  password: z.string().min(6).max(100),
});

const registerValidate = (schema) => (req, res, next) => {
  try {
    console.log(req.body);
    console.log("Validating registration request");
    schema.parse(req.body);
    next();
  } catch (error) {
    console.error("Registration validation error:", error);
    return res.status(400).json(JSON.parse(error.message));
  }
};

export { registerValidate, registerRequest };
