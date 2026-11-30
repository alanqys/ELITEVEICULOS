"use client"

import { useState } from "react";
import Pagina from "../componentes/pagina.componente";
import { ListaVeiculos } from "../componentes/lista-veiculos.componente";
import { veiculos } from "../dados/veiculos";
import { alternarItem } from "../utilitarios";

export default function PaginaFavoritos(){

    // Começa com 3 veículos favoritos de exemplo (guardamos só os ids)
    const [favoritos, setFavoritos] = useState(veiculos.slice(0, 3).map((v) => v.id))
    const salvos = veiculos.filter((v) => favoritos.includes(v.id))

    return (
        <Pagina titulo="Favoritos" subtitulo={salvos.length + " veículos salvos"}>
            {salvos.length === 0
                ? <p className="text-gray-500">Você ainda não tem veículos favoritos.</p>
                : <ListaVeiculos
                    veiculos={salvos}
                    favoritos={favoritos}
                    aoFavoritar={(id) => setFavoritos(alternarItem(favoritos, id))}
                />}
        </Pagina>
    )
}
