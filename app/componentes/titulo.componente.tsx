type TituloProps = {
    principal: string,
    subtitulo?: string
}

export function Titulo({principal, subtitulo}: TituloProps){
    return (
        <div className="flex flex-col">
            <h1 className="text-3xl font-bold">{principal}</h1>
            <h2 className="text-sm text-gray-500">{subtitulo}</h2>
        </div>
    )
}
