import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config/env";

export const jwtHelper = async (payload: JwtPayload) => {
  return jwt.sign(payload, config.JWT as string, {
    expiresIn: "3h",
  });
};

export const refreshToken = async (payload: JwtPayload) => {
  return jwt.sign(payload, config.refresh_token as string, {
    expiresIn: "10d",
  });
};

