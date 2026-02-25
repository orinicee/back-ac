const express = require("express");
const projectsController = require("../controllers/projects.controller");

const router = express.Router();

router.get("/", projectsController.getProjects);
router.get("/:id", projectsController.getProjectById);
router.post("/", projectsController.createProject);

module.exports = router;

