/*
  Warnings:

  - The values [usuario] on the enum `role` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `funcionario` on the `RoteirColet` table. All the data in the column will be lost.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "role_new" AS ENUM ('admin', 'funcionario');
ALTER TABLE "Role" ALTER COLUMN "nome" TYPE "role_new" USING ("nome"::text::"role_new");
ALTER TYPE "role" RENAME TO "role_old";
ALTER TYPE "role_new" RENAME TO "role";
DROP TYPE "role_old";
COMMIT;

-- DropForeignKey
ALTER TABLE "OrdenColeta" DROP CONSTRAINT "OrdenColeta_fk_funcionario_fkey";

-- DropForeignKey
ALTER TABLE "Pagamentos" DROP CONSTRAINT "Pagamentos_fk_funcionario_fkey";

-- DropForeignKey
ALTER TABLE "Relatorio" DROP CONSTRAINT "Relatorio_fk_funcionario_fkey";

-- AlterTable
ALTER TABLE "RoteirColet" DROP COLUMN "funcionario";

-- AddForeignKey
ALTER TABLE "OrdenColeta" ADD CONSTRAINT "OrdenColeta_fk_funcionario_fkey" FOREIGN KEY ("fk_funcionario") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Pagamentos" ADD CONSTRAINT "Pagamentos_fk_funcionario_fkey" FOREIGN KEY ("fk_funcionario") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Relatorio" ADD CONSTRAINT "Relatorio_fk_funcionario_fkey" FOREIGN KEY ("fk_funcionario") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
