import { Filtro } from "./filtro.componente";

type GrupoFiltrosProps<T> = {
    rotulo?: string,
    opcoes: T[],
    estaAtivo: (opcao: T) => boolean,
    aoClicar: (opcao: T) => void,
    formatar?: (opcao: T) => string
}

// Linha de botões de filtro; serve para escolha única ou múltipla,
// quem decide é a função "estaAtivo" da página
export function GrupoFiltros<T>({rotulo, opcoes, estaAtivo, aoClicar, formatar = String}: GrupoFiltrosProps<T>){
    return (
        <div className="flex flex-col gap-2">
            {rotulo && <span className="campo-rotulo">{rotulo}</span>}
            <div className="flex gap-2 flex-wrap">
                {opcoes.map((opcao) => (
                    <Filtro
                        key={formatar(opcao)}
                        texto={formatar(opcao)}
                        ativo={estaAtivo(opcao)}
                        aoClicar={() => aoClicar(opcao)}
                    />
                ))}
            </div>
        </div>
    )
}
