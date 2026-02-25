import { NextFunction, Request, Response } from "express";
import * as projectService from "../services/project.service";

export async function getProjects(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const {
      region,
      city,
      project_type,
      property_type,
      page = "1",
      limit = "10",
    } = req.query as Record<string, string | undefined>;

    const pageNumber = Math.max(parseInt(page ?? "1", 10) || 1, 1);
    const limitNumber = Math.max(parseInt(limit ?? "10", 10) || 10, 1,);

    const result = await projectService.getProjects(
      {
        region: region,
        city: city,
        projectType: project_type,
        propertyType: property_type,
      },
      {
        page: pageNumber,
        limit: limitNumber,
      },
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
  } catch (error) {
    next(error);
  }
}

export async function getProjectBySlug(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { slug } = req.params;

    const project = await projectService.getProjectBySlug(slug);

    if (!project) {
      const err: any = new Error("Proyecto no encontrado");
      err.statusCode = 404;
      throw err;
    }

    res.json({
      success: true,
      data: project,
    });
  } catch (error) {
    next(error);
  }
}

