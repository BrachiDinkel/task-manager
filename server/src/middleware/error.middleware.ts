import type { NextFunction, Request, Response } from "express";

export class HttpError extends Error {
  status: number;
  details?: unknown;

  constructor(status: number, message: string, details?: unknown) {
    super(message);
    this.status = status;
    this.details = details;
    Object.setPrototypeOf(this, HttpError.prototype);
  }
}
export function errorMiddleware(err: unknown, _req: Request, res: Response, _next: NextFunction) {
  console.error(err);

  let status = 500;
  let message = "Internal Server Error";
  let details: unknown = undefined;

  if (err instanceof HttpError) {
    status = err.status;
    message = err.message;
    details = err.details;
  } else if (err instanceof Error) {
    const isProd = process.env.NODE_ENV === "production";
    message = isProd ? "Internal Server Error" : (err.message || message);
  }

  res.status(status).json({
    message,
    ...(details ? { details } : {}),
  });
}
