"use client"

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import LayoutAcesso from "../componentes/layout-acesso.componente";
import { Botao } from "../componentes/botao.componente";
import { GrupoCampos, DadosCampo } from "../componentes/grupo-campos.componente";

export default function PaginaCadastro(){

    const [passo, setPasso] = useState(1)
    const [senha, setSenha] = useState("")
    const [confirmar, setConfirmar] = useState("")
    const [termos, setTermos] = useState(false)
    const [erro, setErro] = useState("")

    // Cada passo tem um título e suas linhas de campos
    const passos: {titulo: string, linhas: DadosCampo[][]}[] = [
        {titulo: "Criar conta", linhas: [
            [{rotulo: "Nome completo", dica: "João da Silva"}],
            [{rotulo: "E-mail", tipo: "email", dica: "seu@email.com"}],
            [{rotulo: "Telefone", dica: "(11) 9 0000-0000"}, {rotulo: "CPF", dica: "000.000.000-00"}],
            [{rotulo: "Senha", tipo: "password", dica: "Mínimo 8 caracteres", aoMudar: setSenha}],
            [{rotulo: "Confirmar senha", tipo: "password", dica: "Repita a senha", aoMudar: setConfirmar}],
        ]},
        {titulo: "Seus dados", linhas: [
            [{rotulo: "Nascimento", tipo: "date"}, {rotulo: "Gênero", opcoes: ["Selecione", "Masculino", "Feminino", "Outro"]}],
            [{rotulo: "CEP", dica: "00000-000"}, {rotulo: "Bairro"}],
            [{rotulo: "Rua"}, {rotulo: "Nº"}],
            [{rotulo: "Cidade"}, {rotulo: "UF"}],
        ]},
        {titulo: "Preferências", linhas: [
            [{rotulo: "Categoria preferida", opcoes: ["Sedan", "Hatch", "SUV", "Pickup", "Esportivo"]}],
            [{rotulo: "Orçamento máximo (R$)", tipo: "number"}],
        ]},
    ]

    const ultimo = passos.length
    const titulo = passos[passo - 1].titulo

    function continuar(){
        // validações do passo 1: cada regra é [deu problema?, mensagem]
        const regras: [boolean, string][] = [
            [senha.length < 8, "A senha precisa ter no mínimo 8 caracteres."],
            [senha !== confirmar, "As senhas não conferem."],
            [!termos, "Aceite os Termos de Uso para continuar."],
        ]
        const falha = passo === 1 && regras.find(([problema]) => problema)

        if(falha){
            setErro(falha[1])
            return
        }

        setErro("")
        setPasso(passo + 1)
    }

    // Cabeçalho do painel branco muda conforme o passo
    const cabecalho = passo === 1 ? (
        <>
            <span>Portal do cliente</span>
            <Link href="/" className="acesso-link">Já tenho conta</Link>
        </>
    ) : (
        <>
            <span>Passo {passo} de {ultimo}</span>
            <button className="acesso-link flex items-center gap-1" onClick={() => setPasso(passo - 1)}>
                <ArrowLeft size={14}/> Voltar
            </button>
        </>
    )

    // Os passos ficam escondidos (hidden) em vez de removidos,
    // assim os campos não perdem o que foi digitado
    return (
        <LayoutAcesso
            titulo={titulo}
            subtitulo="Preencha seus dados para continuar"
            cabecalho={cabecalho}
            rodapeVisual={<p className="text-xs uppercase tracking-widest">Passo {passo} de {ultimo} · {titulo}</p>}
        >
            {passos.map((item, i) => (
                <GrupoCampos key={item.titulo} linhas={item.linhas} oculto={passo !== i + 1}>
                    {i === 0 && (
                        <label className="flex items-center gap-2 text-xs text-gray-500">
                            <input type="checkbox" checked={termos} onChange={() => setTermos(!termos)}/>
                            Li e concordo com os Termos de Uso e a Política de Privacidade
                        </label>
                    )}
                </GrupoCampos>
            ))}

            <p className="text-sm text-red-600">{erro}</p>

            {passo < ultimo
                ? <Botao texto={passo === 1 ? "Cadastrar" : "Continuar"} aoClicar={continuar}/>
                : <Botao texto="Finalizar" link="/catalogo"/>}
        </LayoutAcesso>
    )
}
