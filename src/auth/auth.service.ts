import type { RequestHandler, Response } from "express";
import { pool } from "../config/db";
import type { User } from "../types/User";
import { comparePassword, hashPassword } from "../utils/hashPassword";
import { golbasResponse } from "../utils/globalResponse";
import { jwtHelper, refreshToken } from "../utils/jwtHelper";

export const userRegisterService = async (body: User) => {
  const { name, email, password, role } = body;
  const hashedPassword = await hashPassword(password);

  const result = await pool.query(
    `
        INSERT INTO users(
       name, email, password, role
        ) VALUES($1,$2,$3,$4)
        `,
    [name, email, hashedPassword, role],
  );
  return result;
};

export const userLoginService = async (res: Response, body: any) => {
  const { email, password } = body;

  const result = await pool.query(
    `
  SELECT * FROM users WHERE email=$1
  `,
    [email],
  );

  const user = result.rows[0];

  if (!user) {
    return { result: null, token: null };
  }

  const isPasswordValided = await comparePassword(password, user.password);

  if (!isPasswordValided) {
    return { result: null, token: null };
  }
  const payload = {
    name: result.rows[0].name,
    password: result.rows[0].password,
  };
  const token = await jwtHelper(payload);
  const refresh_token = await refreshToken(payload);

  return { result, token, refresh_token };
};
