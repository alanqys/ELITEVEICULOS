import { Calculator, Car, Heart, LogOut, User } from "lucide-react";
import { Titulo } from "./titulo.componente";
import { Menu } from "./menu.componente";

const itensMenu = [
    {texto: "Catálogo", link: "/catalogo", icone: Car},
    {texto: "Favoritos", link: "/favoritos", icone: Heart},
    {texto: "Simulador", link: "/simulador", icone: Calculator},
    {texto: "Meu perfil", link: "/perfil", icone: User},
    {texto: "Sair", link: "/", icone: LogOut},
]

type PaginaProps = {
    titulo: string,
    subtitulo?: string,
    children: React.ReactNode
}

export default function Pagina({titulo, subtitulo, children}: PaginaProps){
    return (
        <div className="flex min-h-screen">
            <aside className="barra-lateral">
                <h1 className="logo">ELITE VEÍCULOS</h1>
                <Menu itens={itensMenu}/>
            </aside>
            <main className="conteudo-pagina">
                <Titulo principal={titulo} subtitulo={subtitulo}/>
                <div className="coluna">{children}</div>
            </main>
        </div>
    )
}
