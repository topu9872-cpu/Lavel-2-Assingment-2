import express from "express";
import cors from "cors";
import helmet from "helmet";
import userRouter from "./auth/auth.route";
const app = express();
app.use(cors({ origin: ["http://localhost:3000"] }));
app.use(express.json());
app.use(helmet());
app.use(express.urlencoded({ extended: true }));
app.use("/api/v1/users", userRouter);

export default app;
