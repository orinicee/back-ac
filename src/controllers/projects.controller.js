const projectsService = require("../services/projects.service");

async function getProjects(req, res, next) {
  try {
    const { region, ciudad, tipo, estado, page = "1", limit = "10" } = req.query;

    const pageNumber = Math.max(parseInt(page, 10) || 1, 1);
    const limitNumber = Math.max(parseInt(limit, 10) || 10, 1);

    const result = await projectsService.getProjects(
      { region, ciudad, tipo, estado },
      { page: pageNumber, limit: limitNumber }
    );

    res.json({
      success: true,
      data: result.items,
      pagination: {
        total: result.total,
        page: result.page,
        limit: result.limit,
        totalPages: result.totalPages,
      },
    });
  } catch (err) {
    next(err);
  }
}

async function getProjectById(req, res, next) {
  try {
    const id = parseInt(req.params.id, 10);

    if (Number.isNaN(id)) {
      const error = new Error("ID de proyecto inválido");
      error.statusCode = 400;
      throw error;
    }

    const project = await projectsService.getProjectById(id);

    if (!project) {
      const error = new Error("Proyecto no encontrado");
      error.statusCode = 404;
      throw error;
    }

    res.json({
      success: true,
      data: project,
    });
  } catch (err) {
    next(err);
  }
}

async function createProject(req, res, next) {
  try {
    const {
      nombre,
      precio_desde,
      habitaciones,
      banos,
      area_desde,
      imagen_url,
      slug,
      cityId,
      projectTypeId,
      propertyTypeId,
    } = req.body;

    if (
      !nombre ||
      !precio_desde ||
      habitaciones === undefined ||
      banos === undefined ||
      !area_desde ||
      !imagen_url ||
      !slug ||
      !cityId ||
      !projectTypeId ||
      !propertyTypeId
    ) {
      const error = new Error("Faltan campos requeridos");
      error.statusCode = 400;
      throw error;
    }

    const project = await projectsService.createProject({
      nombre,
      precio_desde: Number(precio_desde),
      habitaciones: Number(habitaciones),
      banos: Number(banos),
      area_desde: Number(area_desde),
      imagen_url,
      slug,
      cityId: Number(cityId),
      projectTypeId: Number(projectTypeId),
      propertyTypeId: Number(propertyTypeId),
    });

    res.status(201).json({
      success: true,
      data: project,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getProjects,
  getProjectById,
  createProject,
};

