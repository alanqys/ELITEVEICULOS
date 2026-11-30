import { Titulo } from "./titulo.componente";

type LayoutAcessoProps = {
    titulo: string,
    subtitulo: string,
    cabecalho: React.ReactNode,
    rodapeVisual?: React.ReactNode,
    children: React.ReactNode
}

// Layout das telas de login e cadastro (sem barra lateral)
export default function LayoutAcesso({titulo, subtitulo, cabecalho, rodapeVisual, children}: LayoutAcessoProps) {
    return (
        <div className="flex min-h-screen">
            <section className="acesso-visual">
                <h1 className="logo">ELITE VEÍCULOS</h1>
                <div>{rodapeVisual}</div>
            </section>

            <section className="acesso-painel">
                <div className="flex justify-between items-center p-6 border-b border-neutral-200 text-xs uppercase tracking-widest text-neutral-400">
                    {cabecalho}
                </div>
                <div className="coluna p-10 flex-1 justify-center">
                    <Titulo principal={titulo} subtitulo={subtitulo}/>
                    {children}
                </div>
                <div className="flex justify-between p-6 border-t border-neutral-200 text-xs text-neutral-400">
                    <span>© 2026 Elite Veículos</span>
                    <span>Privacidade · Termos</span>
                </div>
            </section>
        </div>
    )
}
