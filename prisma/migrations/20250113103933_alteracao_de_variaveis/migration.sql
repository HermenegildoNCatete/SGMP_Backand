/*
  Warnings:

  - You are about to drop the column `DataAtualzacao` on the `TarifServico` table. All the data in the column will be lost.
  - You are about to drop the column `PrecoQuilgm` on the `TarifServico` table. All the data in the column will be lost.
  - You are about to drop the column `TaxaAdcions` on the `TarifServico` table. All the data in the column will be lost.
  - You are about to drop the column `TipoResiduo` on the `TarifServico` table. All the data in the column will be lost.
  - Added the required column `precoQuilgm` to the `TarifServico` table without a default value. This is not possible if the table is not empty.
  - Added the required column `taxaAdcions` to the `TarifServico` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "TarifServico" DROP COLUMN "DataAtualzacao",
DROP COLUMN "PrecoQuilgm",
DROP COLUMN "TaxaAdcions",
DROP COLUMN "TipoResiduo",
ADD COLUMN     "dataAtualzacao" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
ADD COLUMN     "precoQuilgm" TEXT NOT NULL,
ADD COLUMN     "taxaAdcions" TEXT NOT NULL;
