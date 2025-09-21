/*
  Warnings:

  - The `dataHora` column on the `OrdenColeta` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "OrdenColeta" DROP COLUMN "dataHora",
ADD COLUMN     "dataHora" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
