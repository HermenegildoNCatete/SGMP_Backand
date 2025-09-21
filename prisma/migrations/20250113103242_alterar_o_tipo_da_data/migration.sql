/*
  Warnings:

  - The `DataAtualzacao` column on the `TarifServico` table would be dropped and recreated. This will lead to data loss if there is data in the column.

*/
-- AlterTable
ALTER TABLE "TarifServico" DROP COLUMN "DataAtualzacao",
ADD COLUMN     "DataAtualzacao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
