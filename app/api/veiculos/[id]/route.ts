import { prisma } from "../../../../lib/prisma";

type Contexto = { params: Promise<{ id: string }> }

const campos = ["nome", "ano", "categoria", "km", "cambio", "combustivel", "cor", "portas", "preco", "descricao"]

function tratarErro(erro: unknown){
    const naoExiste = (erro as { code?: string }).code === "P2025"

    return naoExiste
        ? Response.json({erro: "Veículo não encontrado"}, {status: 404})
        : Response.json({erro: "Dados inválidos"}, {status: 400})
}

export async function GET(_requisicao: Request, {params}: Contexto){
    try {
        const id = Number((await params).id)
        const veiculo = await prisma.veiculo.findUnique({where: {id}})

        return veiculo
            ? Response.json(veiculo)
            : Response.json({erro: "Veículo não encontrado"}, {status: 404})
    } catch (erro) {
        return tratarErro(erro)
    }
}

export async function PUT(requisicao: Request, {params}: Contexto){
    try {
        const id = Number((await params).id)
        const corpo = await requisicao.json()

        if (campos.some((campo) => corpo[campo] === undefined)) {
            return Response.json({erro: "No PUT é preciso enviar todos os campos"}, {status: 400})
        }

        const dados = Object.fromEntries(campos.map((campo) => [campo, corpo[campo]]))
        const veiculo = await prisma.veiculo.update({where: {id}, data: dados})

        return Response.json(veiculo)
    } catch (erro) {
        return tratarErro(erro)
    }
}

export async function PATCH(requisicao: Request, {params}: Contexto){
    try {
        const id = Number((await params).id)
        const dados = await requisicao.json()
        const veiculo = await prisma.veiculo.update({where: {id}, data: dados})

        return Response.json(veiculo)
    } catch (erro) {
        return tratarErro(erro)
    }
}

export async function DELETE(_requisicao: Request, {params}: Contexto){
    try {
        const id = Number((await params).id)
        await prisma.veiculo.delete({where: {id}})

        return Response.json({mensagem: "Veículo removido"})
    } catch (erro) {
        return tratarErro(erro)
    }
}

export async function HEAD(_requisicao: Request, {params}: Contexto){
    try {
        const id = Number((await params).id)
        const veiculo = await prisma.veiculo.findUnique({where: {id}})

        return new Response(null, {status: veiculo ? 200 : 404})
    } catch {
        return new Response(null, {status: 400})
    }
}

export async function OPTIONS(){
    return new Response(null, {
        status: 204,
        headers: {Allow: "GET, PUT, PATCH, DELETE, HEAD, OPTIONS"}
    })
}