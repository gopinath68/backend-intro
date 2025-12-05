import express from "express";
import userRouter from "./routes/user.route.js";
import postRouter from "./routes/post.route.js";

const app = express();

// ---- Middlewares ----
app.use(express.json()); // handles JSON bodies
app.use(express.urlencoded({ extended: true })); // handles form-data & URL-encoded bodies

// ---- Routes ----
app.use("/api/v1/users", userRouter);
app.use("/api/v1/posts", postRouter);

// Example Route Access:
// POST http://localhost:4000/api/v1/users/register

export default app;
