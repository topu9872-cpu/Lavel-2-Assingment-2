import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config/env";
import type { RequestHandler } from "express";
import { golbasResponse } from "./globalResponse";

export const jwtHelper = async (payload: JwtPayload) => {
  return jwt.sign(payload, config.JWT as string, {
    expiresIn: "1h",
  });
};

export const refreshToken = async (payload: JwtPayload) => {
  return jwt.sign(payload, config.refresh_token as string, {
    expiresIn: "10d",
  });
};

export const varifyToken: RequestHandler = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    const token = authHeader?.split(" ")[1];
    if (!token) {
      return golbasResponse(res, "Token required", 401, false);
    }

    jwt.verify(token, config.JWT as string);
    next();
  } catch (error) {
    return golbasResponse(res, "faild to login user", 500, false, error);
  }
};
