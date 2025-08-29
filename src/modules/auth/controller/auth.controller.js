import jwt from "jsonwebtoken";
import { loginRequest } from "../request/login.request.js";
import { registerUser } from "../service/auth.service.js";
import { loginUser } from "../service/auth.service.js";

export const login = async (req, res) => {
  try {
    loginRequest.parse(req.body);
    const { email, password } = req.body;
    const user = await loginUser(email, password);
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.SECRET_KEY,
      {
        expiresIn: "1h",
      }
    );
    return res.status(200).json({ token });
  } catch (error) {
    console.log("Login error:", error);
    return res.status(400).json({ error: error.errors });
  }
};

export const register = async (req, res) => {
  try {
    const user = await registerUser(req.body);
    return res.status(201).json({
      message: "Registration successful",
      data: { email: user.email },
    });
  } catch (error) {
    console.error(error);
    return res.status(400).json({ error: error.errors || error.message });
  }
};
