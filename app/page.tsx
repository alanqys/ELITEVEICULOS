import Link from "next/link";
import LayoutAcesso from "./componentes/layout-acesso.componente";
import { Botao } from "./componentes/botao.componente";
import { GrupoCampos, DadosCampo } from "./componentes/grupo-campos.componente";

const campos: DadosCampo[][] = [
    [{rotulo: "E-mail", tipo: "email", dica: "seu@email.com"}],
    [{rotulo: "Senha", tipo: "password", dica: "••••••••"}],
]

export default function PaginaLogin(){
    return (
        <LayoutAcesso
            titulo="Entrar"
            subtitulo="Acesse sua conta Elite Veículos"
            cabecalho={
                <>
                    <span>Portal do cliente</span>
                    <Link href="/cadastro" className="acesso-link">Criar conta</Link>
                </>
            }
        >
            <GrupoCampos linhas={campos}/>
            <span className="acesso-link text-right">Esqueceu a senha?</span>

            <Botao texto="Acessar" link="/catalogo"/>
            <span className="text-center text-xs text-gray-400">ou</span>
            <Botao texto="Continuar com Google" tipo="secundario"/>
        </LayoutAcesso>
    )
}
