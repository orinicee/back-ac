const leadsService = require("../services/leads.service");

async function createLead(req, res, next) {
  try {
    const { projectId, nombre_cliente, telefono, email, origen } = req.body;

    if (!projectId || !nombre_cliente || !telefono || !email || !origen) {
      const error = new Error("Faltan campos requeridos para el lead");
      error.statusCode = 400;
      throw error;
    }

    const lead = await leadsService.createLead({
      projectId: Number(projectId),
      nombre_cliente,
      telefono,
      email,
      origen,
    });

    res.status(201).json({
      success: true,
      data: lead,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createLead,
};

