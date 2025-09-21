/*
  Warnings:

  - You are about to drop the column `funcao` on the `Funcionario` table. All the data in the column will be lost.
  - You are about to drop the column `tipoOrdem` on the `OrdenColeta` table. All the data in the column will be lost.
  - Added the required column `status` to the `Secretario` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Funcionario" DROP COLUMN "funcao";

-- AlterTable
ALTER TABLE "OrdenColeta" DROP COLUMN "tipoOrdem";

-- AlterTable
ALTER TABLE "Secretario" ADD COLUMN     "status" TEXT NOT NULL;
