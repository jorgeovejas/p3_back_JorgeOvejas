import { Request, Response, NextFunction } from "express";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err);

  if (err.name === "CastError") {
    return res.status(404).json({ message: "Product not found" });
  }

  res.status(500).json({ message: "Internal server error" });
};