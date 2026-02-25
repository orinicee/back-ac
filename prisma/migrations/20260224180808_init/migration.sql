-- CreateEnum
CREATE TYPE "Region" AS ENUM ('ANTIOQUIA', 'CARIBE', 'CUNDINAMARCA');

-- CreateEnum
CREATE TYPE "TipoProyecto" AS ENUM ('APARTAMENTO', 'CASA', 'LOTE');

-- CreateEnum
CREATE TYPE "EstadoProyecto" AS ENUM ('LANZAMIENTO', 'CONSTRUCCION', 'EN_VENTAS');

-- CreateTable
CREATE TABLE "Location" (
    "id" SERIAL NOT NULL,
    "region" "Region" NOT NULL,
    "ciudad" TEXT NOT NULL,

    CONSTRAINT "Location_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Project" (
    "id" SERIAL NOT NULL,
    "locationId" INTEGER NOT NULL,
    "nombre" TEXT NOT NULL,
    "tipo" "TipoProyecto" NOT NULL,
    "estado" "EstadoProyecto" NOT NULL,
    "precio_desde" INTEGER NOT NULL,
    "habitaciones" INTEGER NOT NULL,
    "banos" INTEGER NOT NULL,
    "area" INTEGER NOT NULL,
    "imagen_url" TEXT NOT NULL,

    CONSTRAINT "Project_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Project_locationId_idx" ON "Project"("locationId");

-- AddForeignKey
ALTER TABLE "Project" ADD CONSTRAINT "Project_locationId_fkey" FOREIGN KEY ("locationId") REFERENCES "Location"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
