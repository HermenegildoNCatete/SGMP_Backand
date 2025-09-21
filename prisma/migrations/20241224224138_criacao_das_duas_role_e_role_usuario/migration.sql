-- CreateEnum
CREATE TYPE "role" AS ENUM ('admininstrador', 'usuario', 'cliente');

-- CreateTable
CREATE TABLE "RoleUsuario" (
    "id" TEXT NOT NULL,
    "fk_role" TEXT NOT NULL,
    "fk_usuario" TEXT NOT NULL,

    CONSTRAINT "RoleUsuario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Role" (
    "id" TEXT NOT NULL,
    "nome" "role" NOT NULL,

    CONSTRAINT "Role_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Role_nome_key" ON "Role"("nome");

-- AddForeignKey
ALTER TABLE "RoleUsuario" ADD CONSTRAINT "RoleUsuario_fk_role_fkey" FOREIGN KEY ("fk_role") REFERENCES "Role"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "RoleUsuario" ADD CONSTRAINT "RoleUsuario_fk_usuario_fkey" FOREIGN KEY ("fk_usuario") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
