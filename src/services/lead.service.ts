import prisma from "../config/prismaClient";

export interface CreateLeadInput {
  projectId: number;
  nombre_cliente: string;
  telefono: string;
  email: string;
  origen: string;
}

export async function createLead(data: CreateLeadInput) {
  return prisma.lead.create({
    data,
  });
}

