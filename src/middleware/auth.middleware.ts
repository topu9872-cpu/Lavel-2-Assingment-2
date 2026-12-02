import { globalResponse } from "../utils/globalResponse";
import type { RequestHandler } from "express";
import jwt from 'jsonwebtoken'
import config from "../config/env";
export const varifyToken: RequestHandler = (req, res, next) => {
  const authHeader = req.headers.authorization;

  const token = authHeader?.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : undefined;

  if (!token) {
    return globalResponse(res, "Token required", 401, false);
  }

  try {
    const decoded = jwt.verify(token, config.JWT as string);

    if (typeof decoded === "string") {
      return globalResponse(res, "Invalid token", 401, false);
    }

    (req as any).user = {
      id: Number(decoded.id),
      role: String(decoded.role),
    };

    return next();
  } catch (error) {
    if (
      error instanceof Error &&
      ["JsonWebTokenError", "TokenExpiredError", "NotBeforeError"].includes(error.name)
    ) {
      return globalResponse(res, "Invalid or expired token", 401, false);
    }

    return globalResponse(res, "Internal server error", 500, false);
  }
};