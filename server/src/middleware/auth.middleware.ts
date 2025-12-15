import type { Request, Response, NextFunction } from "express";
import { getFirebaseAdmin } from "../config/firebaseAdmin";

declare module "express-serve-static-core" {
  interface Request {
    user?: { uid: string; email: string | null };
  }
}

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const header = req.headers.authorization ?? "";
    const [type, token] = header.split(" ");

    if (type !== "Bearer" || !token) {
      return res.status(401).json({ message: "Missing Bearer token" });
    }

    const admin = getFirebaseAdmin();
    const decoded = await admin.auth().verifyIdToken(token);

    req.user = { uid: decoded.uid, email: decoded.email ?? null };
    next();
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
}
