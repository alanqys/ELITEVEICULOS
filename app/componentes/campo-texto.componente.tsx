"use client"

type CampoTextoProps = {
    rotulo: string,
    tipo?: string,
    dica?: string,
    valorInicial?: string,
    aoMudar?: (valor: string) => void
}

export function CampoTexto({rotulo, tipo = "text", dica, valorInicial, aoMudar}: CampoTextoProps){
    return (
        <label className="campo">
            <span className="campo-rotulo">{rotulo}</span>
            <input
                className="campo-texto"
                type={tipo}
                placeholder={dica}
                defaultValue={valorInicial}
                onChange={(evento) => aoMudar?.(evento.target.value)}
            />
        </label>
    )
}
