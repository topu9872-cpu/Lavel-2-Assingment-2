import type { Response } from "express";

export const globalResponse = (
  res: Response,
  message: string,
  status: number,
  success: boolean,
  data?: any,
) => {
  return res.status(status).json({
    message,
    success,
    data,
  });
};