const prisma = require("../config/prisma");

/**
 * Obtiene proyectos con filtros y paginación usando el esquema nuevo:
 * - Region / Ciudad: Region.nombre / City.nombre
 * - Tipo de proyecto: ProjectType.nombre (Lanzamiento, En Ventas, etc.)
 * - Tipo de inmueble: PropertyType.nombre (Apartamento, Casa, etc.)
 */
async function getProjects(filters, pagination) {
  const { region, ciudad, tipo, estado } = filters;
  const { page, limit } = pagination;

  const where = {};

  // Region y ciudad ahora vienen vía city.region.nombre y city.nombre
  if (region || ciudad) {
    where.city = {};

    if (region) {
      where.city.region = {
        nombre: {
          equals: region,
          mode: "insensitive",
        },
      };
    }

    if (ciudad) {
      where.city.nombre = {
        contains: ciudad,
        mode: "insensitive",
      };
    }
  }

  // Mapeamos "tipo" (antes enum TipoProyecto) a PropertyType.nombre
  if (tipo) {
    where.propertyType = {
      nombre: {
        equals: tipo,
        mode: "insensitive",
      },
    };
  }

  // Mapeamos "estado" (antes enum EstadoProyecto) a ProjectType.nombre
  if (estado) {
    where.projectType = {
      nombre: {
        equals: estado,
        mode: "insensitive",
      },
    };
  }

  const skip = (page - 1) * limit;
  const take = limit;

  const [items, total] = await Promise.all([
    prisma.project.findMany({
      where,
      include: {
        city: {
          include: {
            region: true,
          },
        },
        projectType: true,
        propertyType: true,
      },
      skip,
      take,
      orderBy: {
        id: "asc",
      },
    }),
    prisma.project.count({ where }),
  ]);

  const totalPages = Math.ceil(total / limit) || 1;

  return {
    items,
    total,
    page,
    limit,
    totalPages,
  };
}

async function getProjectById(id) {
  const project = await prisma.project.findUnique({
    where: { id },
    include: {
      city: {
        include: {
          region: true,
        },
      },
      projectType: true,
      propertyType: true,
    },
  });

  return project;
}

// Crea un proyecto usando el nuevo esquema relacional
async function createProject(data) {
  const {
    cityId,
    projectTypeId,
    propertyTypeId,
    nombre,
    descripcion,
    precio_desde,
    area_desde,
    habitaciones,
    banos,
    imagen_url,
    slug,
  } = data;

  const project = await prisma.project.create({
    data: {
      cityId,
      projectTypeId,
      propertyTypeId,
      nombre,
      descripcion,
      precio_desde,
      area_desde,
      habitaciones,
      banos,
      imagen_url,
      slug,
    },
    include: {
      city: {
        include: {
          region: true,
        },
      },
      projectType: true,
      propertyType: true,
    },
  });

  return project;
}

module.exports = {
  getProjects,
  getProjectById,
  createProject,
};

