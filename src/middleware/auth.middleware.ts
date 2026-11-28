import type { RequestHandler } from "express";
import config from "../config/env";
import { golbasResponse } from "../utils/globalResponse";
import jwt from "jsonwebtoken";

export const varifyToken: RequestHandler = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    const token = authHeader?.split(" ")[1];
    if (!token) {
      return golbasResponse(res, "Token required", 401, false);
    }

    const decoded = jwt.verify(token, config.JWT as string);

    if (typeof decoded === "string") {
      return golbasResponse(res, "Invalid token", 401, false);
    }

    (req as any).user = {
      id: Number(decoded.id),
      role: String(decoded.role),
    };

    next();
  } catch (error) {
    return golbasResponse(res, "faild to login user", 500, false, error);
  }
};
