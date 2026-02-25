import { NextFunction, Request, Response } from "express";
import { z } from "zod";
import * as leadService from "../services/lead.service";

export const createLeadSchema = z.object({
  projectId: z.number().int().positive(),
  nombre_cliente: z.string().min(1),
  telefono: z.string().min(3),
  email: z.string().email(),
  origen: z.string().min(1),
});

export async function createLead(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const lead = await leadService.createLead(req.body);

    res.status(201).json({
      success: true,
      data: lead,
    });
  } catch (error) {
    next(error);
  }
}

