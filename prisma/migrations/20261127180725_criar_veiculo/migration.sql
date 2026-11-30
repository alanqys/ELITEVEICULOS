-- CreateTable
CREATE TABLE "Veiculo" (
    "id" SERIAL NOT NULL,
    "nome" TEXT NOT NULL,
    "ano" INTEGER NOT NULL,
    "categoria" TEXT NOT NULL,
    "km" INTEGER NOT NULL,
    "cambio" TEXT NOT NULL,
    "combustivel" TEXT NOT NULL,
    "cor" TEXT NOT NULL,
    "portas" INTEGER NOT NULL,
    "preco" INTEGER NOT NULL,
    "descricao" TEXT NOT NULL,

    CONSTRAINT "Veiculo_pkey" PRIMARY KEY ("id")
);
