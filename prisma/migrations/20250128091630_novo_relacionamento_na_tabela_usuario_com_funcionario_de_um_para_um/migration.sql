/*
  Warnings:

  - A unique constraint covering the columns `[fk_user]` on the table `Funcionario` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `fk_user` to the `Funcionario` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Funcionario" ADD COLUMN     "fk_user" TEXT NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Funcionario_fk_user_key" ON "Funcionario"("fk_user");

-- AddForeignKey
ALTER TABLE "Funcionario" ADD CONSTRAINT "Funcionario_fk_user_fkey" FOREIGN KEY ("fk_user") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
