type FiltroProps = {
    texto: string,
    ativo: boolean,
    aoClicar: () => void
}

export function Filtro({texto, ativo, aoClicar}: FiltroProps){
    return (
        <button className={`filtro ${ativo ? "filtro-ativo" : ""}`} onClick={aoClicar}>
            {texto}
        </button>
    )
}
