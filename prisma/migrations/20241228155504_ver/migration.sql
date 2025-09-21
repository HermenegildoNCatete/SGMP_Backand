/*
  Warnings:

  - The values [admininstrador] on the enum `role` will be removed. If these variants are still used in the database, this will fail.

*/
-- AlterEnum
BEGIN;
CREATE TYPE "role_new" AS ENUM ('admin', 'usuario', 'cliente');
ALTER TABLE "Role" ALTER COLUMN "nome" TYPE "role_new" USING ("nome"::text::"role_new");
ALTER TYPE "role" RENAME TO "role_old";
ALTER TYPE "role_new" RENAME TO "role";
DROP TYPE "role_old";
COMMIT;
