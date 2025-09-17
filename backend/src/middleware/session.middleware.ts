import { Request, Response, NextFunction } from "express";

export const requireSession = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  const { sessionId } = req.params;
  if (!sessionId) {
    return res.status(400).json({ message: "Session ID required" });
  }
  next();
};
