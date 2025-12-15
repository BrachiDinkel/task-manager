import "dotenv/config";
import express from "express";
import cors from "cors";
import todosRoutes from "./routes/todos.routes";
import { errorMiddleware } from "./middleware/error.middleware";
import weatherRoutes from "./routes/weather.routes";

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

app.get("/health", (_req, res) => res.sendStatus(200));

app.use("/api/todos", todosRoutes);
app.use("/api/weather", weatherRoutes);

app.use(errorMiddleware);


export default app;
