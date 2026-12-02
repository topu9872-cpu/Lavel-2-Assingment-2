import type { RequestHandler } from "express";
import { userShema } from "../../validators/user.validators";
import { globalResponse } from "../../utils/globalResponse";
import { userLoginService, userRegisterService } from "./auth.service";


export const userRegisterController: RequestHandler = async (req, res) => {
  try {
    const validation = userShema.safeParse(req.body);

    if (!validation.success) {
      return globalResponse(
        res,
        "Validation failed",
        400,
        false,
        validation.error.issues,
      );
    }

    const result = await userRegisterService( validation.data);
console.log("Register result:", result);
    return globalResponse(
      res,
      "User registered successfully",
      201,
      true,
      result
    );
  } catch (error:any) {
      if (error.code === "23505") {
    return globalResponse(
      res,
      "Email already exists",
      409,
      false,
    );
  }

    return globalResponse(res, "faild to registered user", 500, false, error);
  }
};

export const userLoginController: RequestHandler = async (req, res) => {
  try {
    const data = (await userLoginService(res, req.body)) || {};

    if (!("result" in data)) {
      return;
    }
    const { result, token, refresh_token } = data;

    if (!result || result.rows.length === 0 || !token) {
      return globalResponse(res, "Invalid email or password", 401, false);
    }

    res.cookie("refresh_token", refresh_token, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 10 * 24 * 60 * 60 * 1000,
      // secure:false in producation will be: true
    });

    return globalResponse(res, "User login successfully", 200, true, {
      user: {
        id: result.rows[0].id,
        name: result.rows[0].name,
        email: result.rows[0].email,
        role: result.rows[0].role,
      },
      token,
    });
  } catch (error: any) {
    return globalResponse(res, "faild to login user", 500, false, error);
  }
};
