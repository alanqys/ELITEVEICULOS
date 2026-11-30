"use client"

import { useState } from "react";
import Pagina from "../componentes/pagina.componente";
import { GrupoFiltros } from "../componentes/grupo-filtros.componente";
import { CampoTexto } from "../componentes/campo-texto.componente";
import { CampoSelecao } from "../componentes/campo-selecao.componente";
import { ListaVeiculos } from "../componentes/lista-veiculos.componente";
import { veiculos } from "../dados/veiculos";
import { alternarItem, moeda } from "../utilitarios";

const categorias = ["Todos", "Sedan", "Hatch", "SUV", "Pickup", "Esportivo"]
const combustiveis = ["Flex", "Gasolina", "Elétrico", "Híbrido"]

export default function PaginaCatalogo(){

    const [categoria, setCategoria] = useState("Todos")
    const [busca, setBusca] = useState("")
    const [precoMax, setPrecoMax] = useState(300000)
    const [combustivel, setCombustivel] = useState<string[]>([])
    const [ordem, setOrdem] = useState("Menor preço")
    const [favoritos, setFavoritos] = useState<number[]>([])

    // A lista é calculada a partir dos estados: mudou um filtro, a lista é refeita
    const listaFiltrada = veiculos
        .filter((v) =>
            (categoria === "Todos" || v.categoria === categoria) &&
            v.nome.toLowerCase().includes(busca.toLowerCase()) &&
            v.preco <= precoMax &&
            (combustivel.length === 0 || combustivel.includes(v.combustivel))
        )
        .sort((a, b) => ordem === "Menor preço" ? a.preco - b.preco : b.preco - a.preco)

    return (
        <Pagina titulo="Catálogo de Veículos" subtitulo={listaFiltrada.length + " veículos encontrados"}>

            <div className="flex gap-4 items-end">
                <CampoTexto rotulo="Buscar" dica="Buscar veículo..." aoMudar={setBusca}/>
                <CampoSelecao rotulo="Ordenar" opcoes={["Menor preço", "Maior preço"]} aoMudar={setOrdem}/>
            </div>

            <GrupoFiltros opcoes={categorias} estaAtivo={(item) => item === categoria} aoClicar={setCategoria}/>

            <div className="flex gap-6 items-center flex-wrap">
                <label className="flex items-center gap-3 text-sm">
                    <span className="campo-rotulo">Preço máximo</span>
                    <input
                        type="range"
                        min={50000}
                        max={300000}
                        step={10000}
                        value={precoMax}
                        onChange={(evento) => setPrecoMax(Number(evento.target.value))}
                    />
                    <strong>{moeda(precoMax)}</strong>
                </label>
                <GrupoFiltros
                    opcoes={combustiveis}
                    estaAtivo={(item) => combustivel.includes(item)}
                    aoClicar={(item) => setCombustivel(alternarItem(combustivel, item))}
                />
            </div>

            <ListaVeiculos
                veiculos={listaFiltrada}
                favoritos={favoritos}
                aoFavoritar={(id) => setFavoritos(alternarItem(favoritos, id))}
            />

        </Pagina>
    )
}
