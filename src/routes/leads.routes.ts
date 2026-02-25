import { Router } from "express";
import {
  createLead,
  createLeadSchema,
} from "../controllers/leads.controller";
import { validateBody } from "../middlewares/validateRequest";

const router = Router();

router.post("/", validateBody(createLeadSchema), createLead);

export default router;

