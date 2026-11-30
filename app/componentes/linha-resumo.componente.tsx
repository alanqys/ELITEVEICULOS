type LinhaResumoProps = {
    rotulo: string,
    valor: string,
    destaque?: boolean
}

export function LinhaResumo({rotulo, valor, destaque = false}: LinhaResumoProps){
    return (
        <p className={`flex justify-between p-3 ${destaque ? "bg-neutral-900 text-white" : "border"}`}>
            <span>{rotulo}</span>
            <strong>{valor}</strong>
        </p>
    )
}
