"use client"

import { useState } from "react";
import { Veiculo } from "../dados/veiculos";
import { moeda } from "../utilitarios";
import { Botao } from "./botao.componente";
import { CartaoVeiculo } from "./cartao-veiculo.componente";
import { Modal } from "./modal.componente";

function DetalhesVeiculo({veiculo}: {veiculo: Veiculo}){

    const detalhes: [string, string | number][] = [
        ["Quilometragem", veiculo.km + " km"],
        ["Câmbio", veiculo.cambio],
        ["Combustível", veiculo.combustivel],
        ["Cor", veiculo.cor],
        ["Portas", veiculo.portas],
        ["Ano", veiculo.ano],
    ]

    return (
        <>
            <div className="grid grid-cols-2 gap-4 text-sm">
                {detalhes.map(([rotulo, valor]) => (
                    <p key={rotulo}><span className="campo-rotulo block">{rotulo}</span>{valor}</p>
                ))}
            </div>
            <p className="text-sm text-gray-600">{veiculo.descricao}</p>
            <div className="flex justify-between items-center">
                <strong className="text-2xl">{moeda(veiculo.preco)}</strong>
                <Botao texto="Simular financiamento" link="/simulador"/>
            </div>
        </>
    )
}

type ListaVeiculosProps = {
    veiculos: Veiculo[],
    favoritos: number[],
    aoFavoritar: (id: number) => void
}

// Grade de cartões + modal de detalhes (usada no catálogo e nos favoritos)
export function ListaVeiculos({veiculos, favoritos, aoFavoritar}: ListaVeiculosProps){

    const [selecionado, setSelecionado] = useState<Veiculo | null>(null)

    return (
        <>
            <div className="grade-cartoes">
                {veiculos.map((veiculo) => (
                    <CartaoVeiculo
                        key={veiculo.id}
                        veiculo={veiculo}
                        favorito={favoritos.includes(veiculo.id)}
                        aoFavoritar={() => aoFavoritar(veiculo.id)}
                        aoDetalhes={() => setSelecionado(veiculo)}
                    />
                ))}
            </div>

            <Modal aberto={selecionado !== null} titulo={selecionado?.nome ?? ""} aoFechar={() => setSelecionado(null)}>
                {selecionado && <DetalhesVeiculo veiculo={selecionado}/>}
            </Modal>
        </>
    )
}
