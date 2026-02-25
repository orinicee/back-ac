import { NextFunction, Request, Response } from "express";
import { ZodSchema, ZodTypeAny } from "zod";

type AnyZodSchema = ZodSchema | ZodTypeAny;

export const validateBody =
  (schema: AnyZodSchema) =>
  (req: Request, _res: Response, next: NextFunction) => {
    const result = (schema as ZodSchema).safeParse(req.body);

    if (!result.success) {
      const error: any = new Error("Datos de entrada inválidos");
      error.statusCode = 400;
      error.details = result.error.flatten();
      return next(error);
    }

    req.body = result.data;
    return next();
  };

export const validateQuery =
  (schema: AnyZodSchema) =>
  (req: Request, _res: Response, next: NextFunction) => {
    const result = (schema as ZodSchema).safeParse(req.query);

    if (!result.success) {
      const error: any = new Error("Parámetros de consulta inválidos");
      error.statusCode = 400;
      error.details = result.error.flatten();
      return next(error);
    }

    req.query = result.data as any;
    return next();
  };

