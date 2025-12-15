import type { Request, Response } from "express";
import { HttpError } from "../middleware/error.middleware";
import { getWeatherFromText } from "../services/weather.service";

export async function getWeather(req: Request, res: Response) {
  const text = String(req.query.text ?? "").trim();
  if (!text) throw new HttpError(400, "text is required");

  const weather = await getWeatherFromText(text);
  return res.json({ weather });
}
