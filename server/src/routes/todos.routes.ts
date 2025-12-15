import { Router } from "express";
import { requireAuth } from "../middleware/auth.middleware";
import * as todosController from "../controllers/todos.controller";
import { asyncHandler } from "../lib/asyncHandler";

const router = Router();
router.use(requireAuth);

router.get("/", asyncHandler(todosController.list));
router.post("/", asyncHandler(todosController.create));
router.patch("/:id", asyncHandler(todosController.update));
router.delete("/:id", asyncHandler(todosController.remove));

export default router;
