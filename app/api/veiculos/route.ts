import { prisma } from "../../../lib/prisma";

// GET /api/veiculos -> lista todos os veículos
export async function GET(){
    const veiculos = await prisma.veiculo.findMany({orderBy: {id: "asc"}})
    return Response.json(veiculos)
}

// POST /api/veiculos -> cadastra um veículo novo
export async function POST(requisicao: Request){
    try {
        const dados = await requisicao.json()
        const veiculo = await prisma.veiculo.create({data: dados})
        return Response.json(veiculo, {status: 201})
    } catch {
        return Response.json({erro: "Dados inválidos"}, {status: 400})
    }
}
