import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware";
import { getWeather } from "../controllers/weather.controller";
import { asyncHandler } from "../lib/asyncHandler";

const router = Router();
router.use(requireAuth);

router.get("/", asyncHandler(getWeather));

export default router;
