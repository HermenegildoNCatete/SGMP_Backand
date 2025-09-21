-- CreateEnum
CREATE TYPE "permissao" AS ENUM ('salvar', 'remover', 'listar', 'editar');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "nome" TEXT,
    "dataNasc" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "passaword" TEXT NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Permissao" (
    "id" TEXT NOT NULL,
    "nome" "permissao" NOT NULL,

    CONSTRAINT "Permissao_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "TipoResiduo" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "clasFiccao" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "requistColta" TEXT NOT NULL,

    CONSTRAINT "TipoResiduo_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "OrdenColeta" (
    "id" TEXT NOT NULL,
    "client" TEXT NOT NULL,
    "dataHora" TEXT NOT NULL,
    "enderecoColet" TEXT NOT NULL,
    "tipoResiduo" TEXT NOT NULL,
    "quantEstimada" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "funcionario" TEXT NOT NULL,

    CONSTRAINT "OrdenColeta_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Funcionario" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "funcao" TEXT NOT NULL,
    "turno" TEXT NOT NULL,
    "contacto" TEXT NOT NULL,
    "status" TEXT NOT NULL,

    CONSTRAINT "Funcionario_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "FrotVeiculos" (
    "id" TEXT NOT NULL,
    "placVeiculo" TEXT NOT NULL,
    "modelo" TEXT NOT NULL,
    "capacidade" TEXT NOT NULL,
    "status" TEXT NOT NULL,
    "motorista" TEXT NOT NULL,
    "fk_funcionario" TEXT NOT NULL,

    CONSTRAINT "FrotVeiculos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LocalDestino" (
    "id" TEXT NOT NULL,
    "nomeLocal" TEXT NOT NULL,
    "endereco" TEXT NOT NULL,
    "tipoResiduo" TEXT NOT NULL,
    "capacidade" TEXT NOT NULL,

    CONSTRAINT "LocalDestino_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Relatorio" (
    "id" TEXT NOT NULL,
    "data" TEXT NOT NULL,
    "cliente" TEXT NOT NULL,
    "peso" TEXT NOT NULL,
    "taxaReclag" TEXT NOT NULL,
    "resumoOper" TEXT NOT NULL,
    "fk_funcionario" TEXT NOT NULL,

    CONSTRAINT "Relatorio_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Contrato" (
    "id" TEXT NOT NULL,
    "cliente" TEXT NOT NULL,
    "tipoServico" TEXT NOT NULL,
    "periodVigencia" TEXT NOT NULL,
    "valorMensal" TEXT NOT NULL,
    "statusCont" TEXT NOT NULL,

    CONSTRAINT "Contrato_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Pagamentos" (
    "id" TEXT NOT NULL,
    "cliente" TEXT NOT NULL,
    "valorPago" TEXT NOT NULL,
    "dataPagament" TEXT NOT NULL,
    "metodoPagament" TEXT NOT NULL,
    "statusPagament" TEXT NOT NULL,

    CONSTRAINT "Pagamentos_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "Feedback" (
    "id" TEXT NOT NULL,
    "dataFedeback" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "sendId" TEXT NOT NULL,
    "receiveId" TEXT NOT NULL,

    CONSTRAINT "Feedback_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AgentesParceiros" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "tipoParceiro" TEXT NOT NULL,
    "contato" TEXT NOT NULL,
    "localizacao" TEXT NOT NULL,

    CONSTRAINT "AgentesParceiros_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "RoteirColet" (
    "id" TEXT NOT NULL,
    "nomeRoteiro" TEXT NOT NULL,
    "veiculo" TEXT NOT NULL,
    "funcionario" TEXT NOT NULL,
    "listaEndereco" TEXT NOT NULL,
    "data" TEXT NOT NULL,

    CONSTRAINT "RoteirColet_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UsuarioPermissao" (
    "id" TEXT NOT NULL,
    "fk_usuario" TEXT NOT NULL,
    "fk_permissao" TEXT NOT NULL,

    CONSTRAINT "UsuarioPermissao_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "FrotVeiculos_fk_funcionario_key" ON "FrotVeiculos"("fk_funcionario");

-- AddForeignKey
ALTER TABLE "FrotVeiculos" ADD CONSTRAINT "FrotVeiculos_fk_funcionario_fkey" FOREIGN KEY ("fk_funcionario") REFERENCES "Funcionario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Relatorio" ADD CONSTRAINT "Relatorio_fk_funcionario_fkey" FOREIGN KEY ("fk_funcionario") REFERENCES "Funcionario"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Feedback" ADD CONSTRAINT "Feedback_sendId_fkey" FOREIGN KEY ("sendId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Feedback" ADD CONSTRAINT "Feedback_receiveId_fkey" FOREIGN KEY ("receiveId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UsuarioPermissao" ADD CONSTRAINT "UsuarioPermissao_fk_usuario_fkey" FOREIGN KEY ("fk_usuario") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "UsuarioPermissao" ADD CONSTRAINT "UsuarioPermissao_fk_permissao_fkey" FOREIGN KEY ("fk_permissao") REFERENCES "Permissao"("id") ON DELETE CASCADE ON UPDATE CASCADE;
