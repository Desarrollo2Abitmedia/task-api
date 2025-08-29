import express from "express";
import cors from "cors";
import jwt from "./utils/authenticateJWT.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

import auth from "./modules/auth/auth.router.js";
import task from "./modules/task/task.router.js";
import comment from "./modules/comment/comment.router.js";

app.use("/auth", auth);
app.use("/tasks", jwt, task);
app.use("/", jwt, comment);

app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
