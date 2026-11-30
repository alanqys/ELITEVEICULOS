"use client"

type CampoSelecaoProps = {
    rotulo: string,
    opcoes: string[],
    valorInicial?: string,
    aoMudar?: (valor: string) => void
}

export function CampoSelecao({rotulo, opcoes, valorInicial, aoMudar}: CampoSelecaoProps){
    return (
        <label className="campo">
            <span className="campo-rotulo">{rotulo}</span>
            <select
                className="campo-texto"
                defaultValue={valorInicial}
                onChange={(evento) => aoMudar?.(evento.target.value)}
            >
                {opcoes.map((opcao) => <option key={opcao} value={opcao}>{opcao}</option>)}
            </select>
        </label>
    )
}
