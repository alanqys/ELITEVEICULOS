import { CampoTexto } from "./campo-texto.componente";
import { CampoSelecao } from "./campo-selecao.componente";

export type DadosCampo = {
    rotulo: string,
    tipo?: string,
    dica?: string,
    valorInicial?: string,
    opcoes?: string[], // se tiver opções, o campo vira um <select>
    aoMudar?: (valor: string) => void
}

type GrupoCamposProps = {
    linhas: DadosCampo[][], // cada lista interna é uma linha de campos lado a lado
    oculto?: boolean,
    children?: React.ReactNode
}

// Monta os campos a partir de uma lista de dados, sem repetir <CampoTexto/> na página
export function GrupoCampos({linhas, oculto = false, children}: GrupoCamposProps){
    return (
        <div className={oculto ? "hidden" : "coluna"}>
            {linhas.map((linha) => (
                <div key={linha[0].rotulo} className="linha-campos">
                    {linha.map(({opcoes, ...campo}) => opcoes
                        ? <CampoSelecao key={campo.rotulo} rotulo={campo.rotulo} opcoes={opcoes} valorInicial={campo.valorInicial} aoMudar={campo.aoMudar}/>
                        : <CampoTexto key={campo.rotulo} {...campo}/>
                    )}
                </div>
            ))}
            {children}
        </div>
    )
}
