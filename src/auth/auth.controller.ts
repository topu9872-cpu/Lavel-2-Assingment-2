import type { RequestHandler } from "express";
import { userService } from "./auth.service";
import { golbasResponse } from "../utils/globalResponse";
import { userShema } from "../validators/user.validators";

export const userController: RequestHandler = async (req, res) => {
  try {
      console.log("BODY:", req.body);
    const validation = userShema.safeParse(req.body);

    if (!validation.success) {
      return golbasResponse(
        res,
        "Validation failed",
        400,
        false,
        validation.error.issues,
      );
    }

    const result = await userService(validation.data);

    return golbasResponse(
      res,
      "User registered successfully",
      201,
      true,
      result,
    );
  } catch (error) {
    return golbasResponse(res, "faild to registered user", 500, false, error);
  }
};
