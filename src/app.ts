import express from "express";
import projectsRoutes from "./routes/projects.routes";
import leadsRoutes from "./routes/leads.routes";
import errorHandler from "./middlewares/errorHandler";

const app = express();

app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/projects", projectsRoutes);
app.use("/api/leads", leadsRoutes);

// Middleware global de manejo de errores
app.use(errorHandler as any);

export default app;

