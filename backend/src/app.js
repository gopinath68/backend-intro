import express from "express";

const app = express(); //create a express app

app.use(express.json());

import userRouter from "./routes/user.route.js";
// import postRouter from "./routes/post.route.js";
// routes declaration
app.use("/api/v1/user", userRouter);
// app.use("api/v1/postes", postRouter);

// example route:http://localHost:4000/api/v1/users/register
export default app;
