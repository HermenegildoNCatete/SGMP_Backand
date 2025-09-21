/*
  Warnings:

  - You are about to drop the column `fk_user` on the `Funcionario` table. All the data in the column will be lost.
  - You are about to drop the column `capacidade` on the `LocalDestino` table. All the data in the column will be lost.
  - You are about to drop the column `endereco` on the `LocalDestino` table. All the data in the column will be lost.
  - You are about to drop the column `fk_funcionario` on the `LocalDestino` table. All the data in the column will be lost.
  - You are about to drop the column `cliente` on the `Pagamentos` table. All the data in the column will be lost.
  - You are about to drop the column `fk_funcionario` on the `Pagamentos` table. All the data in the column will be lost.
  - You are about to drop the column `fk_tipoResiduo` on the `TarifServico` table. All the data in the column will be lost.
  - You are about to drop the `FrotVeiculos` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Permissao` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Relatorio` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `RoteirColet` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `TipoResiduo` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `UsuarioPermissao` table. If the table is not empty, all the data it contains will be lost.
  - A unique constraint covering the columns `[fk_motorista]` on the table `LocalDestino` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[fk_tarifa]` on the table `OrdenColeta` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[fk_tarifa]` on the table `Pagamentos` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `fk_motorista` to the `LocalDestino` table without a default value. This is not possible if the table is not empty.
  - Added the required column `qt` to the `LocalDestino` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipoResiduo` to the `LocalDestino` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fk_tarifa` to the `OrdenColeta` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tipoOrdem` to the `OrdenColeta` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fk_tarifa` to the `Pagamentos` table without a default value. This is not possible if the table is not empty.

*/
-- DropForeignKey
ALTER TABLE "FrotVeiculos" DROP CONSTRAINT "FrotVeiculos_fk_funcionario_fkey";

-- DropForeignKey
ALTER TABLE "Funcionario" DROP CONSTRAINT "Funcionario_fk_user_fkey";

-- DropForeignKey
ALTER TABLE "LocalDestino" DROP CONSTRAINT "LocalDestino_fk_funcionario_fkey";

-- DropForeignKey
ALTER TABLE "OrdenColeta" DROP CONSTRAINT "OrdenColeta_fk_funcionario_fkey";

-- DropForeignKey
ALTER TABLE "Pagamentos" DROP CONSTRAINT "Pagamentos_fk_funcionario_fkey";

-- DropForeignKey
ALTER TABLE "Relatorio" DROP CONSTRAINT "Relatorio_fk_funcionario_fkey";

-- DropForeignKey
ALTER TABLE "RoteirColet" DROP CONSTRAINT "RoteirColet_fk_frotVeiculos_fkey";

-- DropForeignKey
ALTER TABLE "TarifServico" DROP CONSTRAINT "TarifServico_fk_tipoResiduo_fkey";

-- DropForeignKey
ALTER TABLE "TipoResiduo" DROP CONSTRAINT "TipoResiduo_fk_localDestino_fkey";

-- DropForeignKey
ALTER TABLE "UsuarioPermissao" DROP CONSTRAINT "UsuarioPermissao_fk_permissao_fkey";

-- DropForeignKey
ALTER TABLE "UsuarioPermissao" DROP CONSTRAINT "UsuarioPermissao_fk_usuario_fkey";

-- DropIndex
DROP INDEX "Funcionario_fk_user_key";

-- DropIndex
DROP INDEX "LocalDestino_fk_funcionario_key";

-- AlterTable
ALTER TABLE "Funcionario" DROP COLUMN "fk_user";

-- AlterTable
ALTER TABLE "LocalDestino" DROP COLUMN "capacidade",
DROP COLUMN "endereco",
DROP COLUMN "fk_funcionario",
ADD COLUMN     "fk_motorista" TEXT NOT NULL,
ADD COLUMN     "qt" INTEGER NOT NULL,
ADD COLUMN     "tipoResiduo" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "OrdenColeta" ADD COLUMN     "fk_tarifa" TEXT NOT NULL,
ADD COLUMN     "tipoOrdem" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Pagamentos" DROP COLUMN "cliente",
DROP COLUMN "fk_funcionario",
ADD COLUMN     "fk_tarifa" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "TarifServico" DROP COLUMN "fk_tipoResiduo";

-- DropTable
DROP TABLE "FrotVeiculos";

-- DropTable
DROP TABLE "Permissao";

-- DropTable
DROP TABLE "Relatorio";

-- DropTable
DROP TABLE "RoteirColet";

-- DropTable
DROP TABLE "TipoResiduo";

-- DropTable
DROP TABLE "UsuarioPermissao";

-- CreateTable
CREATE TABLE "Secretario" (
    "id" TEXT NOT NULL,
    "fk_user" TEXT NOT NULL,
    "fk_funcionario" TEXT NOT NULL,

    CONSTRAINT "Secretario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Motorista" (
    "id" TEXT NOT NULL,
    "disponibilidade" TEXT NOT NULL,
    "fk_funcionario" TEXT NOT NULL,

    CONSTRAINT "Motorista_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Secretario_fk_user_key" ON "Secretario"("fk_user");

-- CreateIndex
CREATE UNIQUE INDEX "Secretario_fk_funcionario_key" ON "Secretario"("fk_funcionario");

-- CreateIndex
CREATE UNIQUE INDEX "Motorista_fk_funcionario_key" ON "Motorista"("fk_funcionario");

-- CreateIndex
CREATE UNIQUE INDEX "LocalDestino_fk_motorista_key" ON "LocalDestino"("fk_motorista");

-- CreateIndex
CREATE UNIQUE INDEX "OrdenColeta_fk_tarifa_key" ON "OrdenColeta"("fk_tarifa");

-- CreateIndex
CREATE UNIQUE INDEX "Pagamentos_fk_tarifa_key" ON "Pagamentos"("fk_tarifa");

-- AddForeignKey
ALTER TABLE "Secretario" ADD CONSTRAINT "Secretario_fk_user_fkey" FOREIGN KEY ("fk_user") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Secretario" ADD CONSTRAINT "Secretario_fk_funcionario_fkey" FOREIGN KEY ("fk_funcionario") REFERENCES "Funcionario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Motorista" ADD CONSTRAINT "Motorista_fk_funcionario_fkey" FOREIGN KEY ("fk_funcionario") REFERENCES "Funcionario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pagamentos" ADD CONSTRAINT "Pagamentos_fk_tarifa_fkey" FOREIGN KEY ("fk_tarifa") REFERENCES "TarifServico"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrdenColeta" ADD CONSTRAINT "OrdenColeta_fk_funcionario_fkey" FOREIGN KEY ("fk_funcionario") REFERENCES "Funcionario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "OrdenColeta" ADD CONSTRAINT "OrdenColeta_fk_tarifa_fkey" FOREIGN KEY ("fk_tarifa") REFERENCES "TarifServico"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LocalDestino" ADD CONSTRAINT "LocalDestino_fk_motorista_fkey" FOREIGN KEY ("fk_motorista") REFERENCES "Motorista"("id") ON DELETE CASCADE ON UPDATE CASCADE;
