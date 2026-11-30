import Link from "next/link";
import { LucideIcon } from "lucide-react";

type ItemMenu = {
    texto: string,
    link: string,
    icone: LucideIcon
}

export function Menu({itens}: {itens: ItemMenu[]}){
    return (
        <ul>
            {itens.map(({texto, link, icone: Icone}) => (
                <li key={link}>
                    <Link href={link} className="item-menu">
                        <Icone size={20}/>
                        <span>{texto}</span>
                    </Link>
                </li>
            ))}
        </ul>
    )
}
