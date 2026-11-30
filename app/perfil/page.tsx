"use client"

import { useState } from "react";
import { LockKeyhole, MapPin, SlidersHorizontal, User } from "lucide-react";
import Pagina from "../componentes/pagina.componente";
import { Botao } from "../componentes/botao.componente";
import { GrupoCampos, DadosCampo } from "../componentes/grupo-campos.componente";

const abas = [
    {nome: "Dados pessoais", icone: User},
    {nome: "Endereço", icone: MapPin},
    {nome: "Segurança", icone: LockKeyhole},
    {nome: "Preferências", icone: SlidersHorizontal},
]

const dadosPessoais: DadosCampo[][] = [
    [{rotulo: "Nome completo", valorInicial: "João da Silva"}, {rotulo: "E-mail", tipo: "email", valorInicial: "joao.silva@email.com"}],
    [{rotulo: "Telefone", valorInicial: "(11) 9 8765-4321"}, {rotulo: "CPF", valorInicial: "123.456.789-00"}],
    [{rotulo: "Nascimento", tipo: "date", valorInicial: "1990-06-15"}, {rotulo: "Gênero", opcoes: ["Masculino", "Feminino", "Outro"]}],
]

export default function PaginaPerfil(){

    const [aba, setAba] = useState("Dados pessoais")
    const [salvo, setSalvo] = useState(false)

    return (
        <Pagina titulo="Meu perfil" subtitulo="Atualize suas informações">
            <div className="flex gap-8 flex-wrap">

                <nav className="flex flex-col w-56">
                    {abas.map(({nome, icone: Icone}) => (
                        <button
                            key={nome}
                            className={`item-menu ${aba === nome ? "bg-neutral-100 font-bold" : ""}`}
                            onClick={() => setAba(nome)}
                        >
                            <Icone size={18}/> {nome}
                        </button>
                    ))}
                </nav>

                <div className="coluna flex-1 max-w-2xl">
                    {aba === "Dados pessoais" ? (
                        <>
                            <GrupoCampos linhas={dadosPessoais}/>
                            <div className="flex items-center gap-4">
                                <Botao texto="Salvar alterações" aoClicar={() => setSalvo(true)}/>
                                <span className="text-sm text-green-600">{salvo && "Alterações salvas!"}</span>
                            </div>
                        </>
                    ) : (
                        <p className="text-gray-500">Seção “{aba}” em construção.</p>
                    )}
                </div>

            </div>
        </Pagina>
    )
}
