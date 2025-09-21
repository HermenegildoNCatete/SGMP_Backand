/*
  Warnings:

  - The `dataPagament` column on the `Pagamentos` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `data` column on the `Relatorio` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `data` column on the `RoteirColet` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "Pagamentos" DROP COLUMN "dataPagament",
ADD COLUMN     "dataPagament" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "Relatorio" DROP COLUMN "data",
ADD COLUMN     "data" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

-- AlterTable
ALTER TABLE "RoteirColet" DROP COLUMN "data",
ADD COLUMN     "data" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
