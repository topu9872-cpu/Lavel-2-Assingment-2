import type { Response } from "express";
import { pool } from "../../config/db";
import type { User } from "../../types/User";
import { comparePassword, hashPassword } from "../../utils/hashPassword";
import { globalResponse } from "../../utils/globalResponse";
import { jwtHelper, refreshToken } from "../../middleware/jwtHelper";

export const userRegisterService = async (res: Response, body: User) => {
  try {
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
  } catch (error: any) {
    return globalResponse(res, error.massage, 500, false, error);
  }
};

export const userLoginService = async (res: Response, body: any) => {
  try {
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
      id: result.rows[0].id,
      name: result.rows[0].name,
      role: result.rows[0].role,
      email: result.rows[0].email,
    };
    const token = await jwtHelper(payload);
    const refresh_token = await refreshToken(payload);

    return { result, token, refresh_token };
  } catch (error: any) {
    return globalResponse(res, error.massage, 500, false, error);
  }
};
