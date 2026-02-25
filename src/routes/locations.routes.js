const express = require("express");
const locationsController = require("../controllers/locations.controller");

const router = express.Router();

router.get("/", locationsController.getLocations);
router.post("/", locationsController.createLocation);

module.exports = router;

