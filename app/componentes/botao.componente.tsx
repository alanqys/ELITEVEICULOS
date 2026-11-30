import Link from "next/link";

type BotaoProps = {
    texto: string,
    tipo?: "primario" | "secundario",
    link?: string,
    aoClicar?: () => void
}

// Com "link" vira um <Link>; sem "link" vira um <button>
export function Botao({texto, tipo = "primario", link, aoClicar}: BotaoProps){

    const classe = `botao botao-${tipo}`

    return link
        ? <Link href={link} className={classe}>{texto}</Link>
        : <button className={classe} onClick={aoClicar}>{texto}</button>
}
