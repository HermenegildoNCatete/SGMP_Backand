/*
  Warnings:

  - Added the required column `mensagem` to the `Feedback` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Feedback" ADD COLUMN     "mensagem" TEXT NOT NULL;
