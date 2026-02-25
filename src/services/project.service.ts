import prisma from "../config/prismaClient";

export interface ProjectFilters {
  region?: string;
  city?: string;
  projectType?: string;
  propertyType?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export async function getProjects(
  filters: ProjectFilters,
  pagination: PaginationParams,
) {
  const { region, city, projectType, propertyType } = filters;
  const { page, limit } = pagination;

  const where: any = {};

  if (region || city) {
    where.city = {};

    if (region) {
      where.city.region = {
        nombre: {
          equals: region,
          mode: "insensitive",
        },
      };
    }

    if (city) {
      where.city.nombre = {
        equals: city,
        mode: "insensitive",
      };
    }
  }

  if (projectType) {
    where.projectType = {
      nombre: {
        equals: projectType,
        mode: "insensitive",
      },
    };
  }

  if (propertyType) {
    where.propertyType = {
      nombre: {
        equals: propertyType,
        mode: "insensitive",
      },
    };
  }

  const skip = (page - 1) * limit;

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
      take: limit,
      orderBy: {
        id: "asc",
      },
    }),
    prisma.project.count({ where }),
  ]);

  const totalPages = Math.max(Math.ceil(total / limit), 1);

  return {
    items,
    total,
    page,
    limit,
    totalPages,
  };
}

export async function getProjectBySlug(slug: string) {
  return prisma.project.findUnique({
    where: { slug },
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
}

