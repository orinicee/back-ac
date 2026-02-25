const locationsService = require("../services/locations.service");

async function getLocations(req, res, next) {
  try {
    const locations = await locationsService.getLocations();

    res.json({
      success: true,
      data: locations,
    });
  } catch (err) {
    next(err);
  }
}

async function createLocation(req, res, next) {
  try {
    const { region, ciudad } = req.body;

    if (!region || !ciudad) {
      const error = new Error("region y ciudad son requeridos");
      error.statusCode = 400;
      throw error;
    }

    const location = await locationsService.createLocation({
      region,
      ciudad,
    });

    res.status(201).json({
      success: true,
      data: location,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getLocations,
  createLocation,
};


