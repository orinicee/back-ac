import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL,
});

const prisma = new PrismaClient({ adapter });

async function main() {
  // Regiones
  const antioquia = await prisma.region.upsert({
    where: { nombre: "Antioquia" },
    update: {},
    create: { nombre: "Antioquia" },
  });

  const cundinamarca = await prisma.region.upsert({
    where: { nombre: "Cundinamarca" },
    update: {},
    create: { nombre: "Cundinamarca" },
  });

  const caribe = await prisma.region.upsert({
    where: { nombre: "Caribe" },
    update: {},
    create: { nombre: "Caribe" },
  });

  // Ciudades
  const envigado = await prisma.city.upsert({
    where: {
      regionId_nombre: {
        regionId: antioquia.id,
        nombre: "Envigado",
      },
    },
    update: {},
    create: {
      nombre: "Envigado",
      regionId: antioquia.id,
    },
  });

  const medellin = await prisma.city.upsert({
    where: {
      regionId_nombre: {
        regionId: antioquia.id,
        nombre: "Medellín",
      },
    },
    update: {},
    create: {
      nombre: "Medellín",
      regionId: antioquia.id,
    },
  });

  const bogota = await prisma.city.upsert({
    where: {
      regionId_nombre: {
        regionId: cundinamarca.id,
        nombre: "Bogotá",
      },
    },
    update: {},
    create: {
      nombre: "Bogotá",
      regionId: cundinamarca.id,
    },
  });

  const cartagena = await prisma.city.upsert({
    where: {
      regionId_nombre: {
        regionId: caribe.id,
        nombre: "Cartagena",
      },
    },
    update: {},
    create: {
      nombre: "Cartagena",
      regionId: caribe.id,
    },
  });

  // Tipos de proyecto
  const lanzamiento = await prisma.projectType.upsert({
    where: { nombre: "Lanzamiento" },
    update: {},
    create: { nombre: "Lanzamiento" },
  });

  const enVentas = await prisma.projectType.upsert({
    where: { nombre: "En Ventas" },
    update: {},
    create: { nombre: "En Ventas" },
  });

  const usados = await prisma.projectType.upsert({
    where: { nombre: "Usados" },
    update: {},
    create: { nombre: "Usados" },
  });

  const comercio = await prisma.projectType.upsert({
    where: { nombre: "Comercio" },
    update: {},
    create: { nombre: "Comercio" },
  });

  // Tipos de propiedad
  const apartamento = await prisma.propertyType.upsert({
    where: { nombre: "Apartamento" },
    update: {},
    create: { nombre: "Apartamento" },
  });

  const casa = await prisma.propertyType.upsert({
    where: { nombre: "Casa" },
    update: {},
    create: { nombre: "Casa" },
  });

  const lote = await prisma.propertyType.upsert({
    where: { nombre: "Lote" },
    update: {},
    create: { nombre: "Lote" },
  });

  const oficina = await prisma.propertyType.upsert({
    where: { nombre: "Oficina" },
    update: {},
    create: { nombre: "Oficina" },
  });

  // Proyectos (al menos 5, dos en Envigado, Antioquia y tipo "Lanzamiento")
  await prisma.project.upsert({
    where: { slug: "terralto-envigado" },
    update: {},
    create: {
      cityId: envigado.id,
      projectTypeId: lanzamiento.id,
      propertyTypeId: apartamento.id,
      nombre: "Terralto",
      descripcion: "Proyecto de apartamentos en Envigado, Antioquia.",
      precio_desde: 450_000_000,
      area_desde: 60,
      habitaciones: 2,
      banos: 2,
      imagen_url: "https://example.com/terralto.jpg",
      slug: "terralto-envigado",
    },
  });

  await prisma.project.upsert({
    where: { slug: "pino-claro-envigado" },
    update: {},
    create: {
      cityId: envigado.id,
      projectTypeId: lanzamiento.id,
      propertyTypeId: apartamento.id,
      nombre: "Pino Claro",
      descripcion: "Lanzamiento de apartamentos en Envigado, Antioquia.",
      precio_desde: 520_000_000,
      area_desde: 70,
      habitaciones: 3,
      banos: 2,
      imagen_url: "https://example.com/pino-claro.jpg",
      slug: "pino-claro-envigado",
    },
  });

  await prisma.project.upsert({
    where: { slug: "altavista-medellin" },
    update: {},
    create: {
      cityId: medellin.id,
      projectTypeId: enVentas.id,
      propertyTypeId: apartamento.id,
      nombre: "Altavista",
      descripcion: "Proyecto en venta en Medellín.",
      precio_desde: 380_000_000,
      area_desde: 55,
      habitaciones: 2,
      banos: 2,
      imagen_url: "https://example.com/altavista.jpg",
      slug: "altavista-medellin",
    },
  });

  await prisma.project.upsert({
    where: { slug: "torres-del-parque-bogota" },
    update: {},
    create: {
      cityId: bogota.id,
      projectTypeId: usados.id,
      propertyTypeId: apartamento.id,
      nombre: "Torres del Parque",
      descripcion: "Proyecto de usados en Bogotá.",
      precio_desde: 600_000_000,
      area_desde: 80,
      habitaciones: 3,
      banos: 2,
      imagen_url: "https://example.com/torres-del-parque.jpg",
      slug: "torres-del-parque-bogota",
    },
  });

  await prisma.project.upsert({
    where: { slug: "bahia-caribe-cartagena" },
    update: {},
    create: {
      cityId: cartagena.id,
      projectTypeId: comercio.id,
      propertyTypeId: oficina.id,
      nombre: "Bahía Caribe",
      descripcion: "Proyecto comercial en Cartagena.",
      precio_desde: 750_000_000,
      area_desde: 90,
      habitaciones: 0,
      banos: 1,
      imagen_url: "https://example.com/bahia-caribe.jpg",
      slug: "bahia-caribe-cartagena",
    },
  });
}

main()
  .then(async () => {
    console.log("Seed de Prisma completado.");
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });

