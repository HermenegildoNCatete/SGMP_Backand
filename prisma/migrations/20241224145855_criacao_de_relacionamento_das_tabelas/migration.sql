/*
  Warnings:

  - You are about to drop the column `tipoResiduo` on the `LocalDestino` table. All the data in the column will be lost.
  - You are about to drop the column `funcionario` on the `OrdenColeta` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[fk_funcionario]` on the table `LocalDestino` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `fk_funcionario` to the `LocalDestino` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fk_funcionario` to the `OrdenColeta` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fk_funcionario` to the `Pagamentos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fk_frotVeiculos` to the `RoteirColet` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fk_tipoResiduo` to the `TarifServico` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fk_localDestino` to the `TipoResiduo` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "LocalDestino" DROP COLUMN "tipoResiduo",
ADD COLUMN     "fk_funcionario" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "OrdenColeta" DROP COLUMN "funcionario",
ADD COLUMN     "fk_funcionario" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Pagamentos" ADD COLUMN     "fk_funcionario" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "RoteirColet" ADD COLUMN     "fk_frotVeiculos" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "TarifServico" ADD COLUMN     "fk_tipoResiduo" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "TipoResiduo" ADD COLUMN     "fk_localDestino" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "LocalDestino_fk_funcionario_key" ON "LocalDestino"("fk_funcionario");

-- AddForeignKey
ALTER TABLE "TipoResiduo" ADD CONSTRAINT "TipoResiduo_fk_localDestino_fkey" FOREIGN KEY ("fk_localDestino") REFERENCES "LocalDestino"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "TarifServico" ADD CONSTRAINT "TarifServico_fk_tipoResiduo_fkey" FOREIGN KEY ("fk_tipoResiduo") REFERENCES "TipoResiduo"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LocalDestino" ADD CONSTRAINT "LocalDestino_fk_funcionario_fkey" FOREIGN KEY ("fk_funcionario") REFERENCES "Funcionario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrdenColeta" ADD CONSTRAINT "OrdenColeta_fk_funcionario_fkey" FOREIGN KEY ("fk_funcionario") REFERENCES "Funcionario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pagamentos" ADD CONSTRAINT "Pagamentos_fk_funcionario_fkey" FOREIGN KEY ("fk_funcionario") REFERENCES "Funcionario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RoteirColet" ADD CONSTRAINT "RoteirColet_fk_frotVeiculos_fkey" FOREIGN KEY ("fk_frotVeiculos") REFERENCES "FrotVeiculos"("id") ON DELETE CASCADE ON UPDATE CASCADE;
