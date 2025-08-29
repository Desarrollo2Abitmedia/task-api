import express from "express";
import { loginValidate, loginRequest } from "./request/login.request.js";
import { login, register } from "./controller/auth.controller.js";
import {
  registerValidate,
  registerRequest,
} from "./request/register.request.js";

const router = express.Router();

router.post("/login", loginValidate(loginRequest), login);
router.post("/register", registerValidate(registerRequest), register);

export default router;
