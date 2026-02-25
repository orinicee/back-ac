const prisma = require("../config/prisma");

async function createLead(data) {
  const { projectId, nombre_cliente, telefono, email, origen } = data;

  const lead = await prisma.lead.create({
    data: {
      projectId,
      nombre_cliente,
      telefono,
      email,
      origen,
    },
  });

  return lead;
}

module.exports = {
  createLead,
};

