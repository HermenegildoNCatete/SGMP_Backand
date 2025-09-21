/*
  Warnings:

  - Changed the type of `valorPago` on the `Pagamentos` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "Pagamentos" DROP COLUMN "valorPago",
ADD COLUMN     "valorPago" DOUBLE PRECISION NOT NULL;
