-- CreateTable
CREATE TABLE "TarifServico" (
    "id" TEXT NOT NULL,
    "TipoResiduo" TEXT NOT NULL,
    "PrecoQuilgm" TEXT NOT NULL,
    "TaxaAdcions" TEXT NOT NULL,
    "DataAtualzacao" TEXT NOT NULL,

    CONSTRAINT "TarifServico_pkey" PRIMARY KEY ("id")
);
