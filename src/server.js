import "dotenv/config";
import express from "express";
import { connectDB, disconnectDB } from "./config/db.js";
import cors from "cors";
import authRouter from "./routers/authRouter.js";
import taskRouter from "./routers/taskRouter.js";
import cookieParser from "cookie-parser";
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);

//ROUTES
app.use("/auth", authRouter);
app.use("/task", taskRouter);

const PORT = process.env.PORT;
await connectDB();

app.listen(PORT, () => {
  console.log(`app run on port : ${PORT}`);
});
