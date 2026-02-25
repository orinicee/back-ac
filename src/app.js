const express = require("express");
const projectsRoutes = require("./routes/projects.routes");
const locationsRoutes = require("./routes/locations.routes");
const leadsRoutes = require("./routes/leads.routes");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/projects", projectsRoutes);
app.use("/api/locations", locationsRoutes);
app.use("/api/leads", leadsRoutes);

app.use(errorHandler);

module.exports = app;

