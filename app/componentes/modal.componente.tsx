import { X } from "lucide-react"

type ModalProps = {
    aberto: boolean,
    titulo: string,
    aoFechar: () => void,
    children: React.ReactNode
}

export function Modal({aberto, titulo, aoFechar, children}: ModalProps){

    // modal fechado não mostra nada
    if(!aberto) return null

    return (
        <div className="fundo-modal">
            <div className="modal">
                <div className="flex justify-between items-center">
                    <h2 className="text-xl font-bold">{titulo}</h2>
                    <button className="cursor-pointer" onClick={aoFechar}><X/></button>
                </div>
                {children}
            </div>
        </div>
    )
}
