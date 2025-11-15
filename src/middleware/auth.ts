import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const auth = (req: Request, res: Response, next: NextFunction) => {
  const hdr = req.headers.authorization;

  if (!hdr || !hdr.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Token inválido" });
  }

  const token = hdr.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
      id: string;
      email: string;
    };

    (req as any).user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Token invalido" });
  }
};

