import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import authRouter from "./modules/auth/auth.route";
import eventsRouter from "./modules/even/even.route";
import bookingsRouter from "./modules/bookings/bookings.route";

const app = express();
app.use(cors({ origin: ["http://localhost:3000"] }));
app.use(express.json());
app.use(helmet());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/events", eventsRouter);
app.use("/api/v1/bookings", bookingsRouter);
export default app;
