import type { Response } from "express";

export const successReponse = <T>(
  res: Response,
  message: string,
  data: T,
  status: number = 200,
) => {
  res.status(status);
};

export const errorResonse = (
  res: Response,
  message: string = "Internal Server Error",
  status: number = 500,
) => {
  res.status(status).json({
    success: false,
    message,
    status,
  });
};
