const prisma = require("../config/prisma");

// Devuelve ciudades con su región asociada
async function getLocations() {
  const cities = await prisma.city.findMany({
    include: {
      region: true,
    },
    orderBy: {
      id: "asc",
    },
  });

  return cities;
}

// Crea (o reutiliza) una región y luego crea una ciudad asociada
async function createLocation(data) {
  const { region, ciudad } = data;

  const regionRecord = await prisma.region.upsert({
    where: { nombre: region },
    update: {},
    create: { nombre: region },
  });

  const city = await prisma.city.create({
    data: {
      nombre: ciudad,
      regionId: regionRecord.id,
    },
    include: {
      region: true,
    },
  });

  return city;
}

module.exports = {
  getLocations,
  createLocation,
};


