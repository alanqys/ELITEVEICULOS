"use client"

import { useState } from "react";
import Pagina from "../componentes/pagina.componente";
import { GrupoFiltros } from "../componentes/grupo-filtros.componente";
import { LinhaResumo } from "../componentes/linha-resumo.componente";
import { veiculos } from "../dados/veiculos";
import { moeda } from "../utilitarios";

const entradas = [0, 10, 20, 30]
const prazos = [12, 24, 36, 48, 60, 72]
const taxas = [0.99, 1.19, 1.29, 1.49, 1.79, 1.99]

export default function PaginaSimulador(){

    const [veiculo, setVeiculo] = useState(veiculos[0])
    const [entradaPercentual, setEntradaPercentual] = useState(0)
    const [prazo, setPrazo] = useState(48)
    const [taxa, setTaxa] = useState(1.49)

    // Cálculo do financiamento (Tabela Price)
    const entrada = veiculo.preco * entradaPercentual / 100
    const financiado = veiculo.preco - entrada
    const juros = taxa / 100
    const parcela = (financiado * juros) / (1 - Math.pow(1 + juros, -prazo))
    const total = parcela * prazo

    return (
        <Pagina titulo="Simulação de Financiamento" subtitulo="Escolha o veículo, a entrada, o prazo e a taxa">
            <div className="flex gap-8 flex-wrap">

                <div className="coluna flex-1">
                    <div className="flex flex-col gap-2">
                        <GrupoFiltros
                            rotulo="Veículo"
                            opcoes={veiculos}
                            estaAtivo={(item) => item.id === veiculo.id}
                            aoClicar={setVeiculo}
                            formatar={(item) => item.nome}
                        />
                        <p className="text-sm">Valor do veículo: <strong>{moeda(veiculo.preco)}</strong></p>
                    </div>
                    <GrupoFiltros rotulo="Entrada" opcoes={entradas} estaAtivo={(item) => item === entradaPercentual} aoClicar={setEntradaPercentual} formatar={(item) => item + "%"}/>
                    <GrupoFiltros rotulo="Prazo" opcoes={prazos} estaAtivo={(item) => item === prazo} aoClicar={setPrazo} formatar={(item) => item + "x"}/>
                    <GrupoFiltros rotulo="Taxa mensal" opcoes={taxas} estaAtivo={(item) => item === taxa} aoClicar={setTaxa} formatar={(item) => item + "%"}/>
                </div>

                <div className="cartao p-6 gap-4 flex-1 items-center text-center">
                    <span className="campo-rotulo">Parcela estimada</span>
                    <strong className="text-5xl">{moeda(parcela)}</strong>
                    <span className="text-sm text-gray-500">por mês · {prazo}x</span>
                    <div className="w-full flex flex-col gap-2 text-sm">
                        <LinhaResumo rotulo="Valor financiado" valor={moeda(financiado)}/>
                        <LinhaResumo rotulo="Entrada" valor={moeda(entrada)}/>
                        <LinhaResumo rotulo="Taxa de juros" valor={taxa + "% a.m."}/>
                        <LinhaResumo rotulo="Total de juros" valor={moeda(total - financiado)}/>
                        <LinhaResumo rotulo="Total a pagar" valor={moeda(total + entrada)} destaque/>
                    </div>
                </div>

            </div>
        </Pagina>
    )
}
