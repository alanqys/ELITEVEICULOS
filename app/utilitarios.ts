export function moeda(valor: number){
    return "R$ " + Math.round(valor).toLocaleString("pt-BR")
}

// Adiciona o item se ele não estiver na lista; remove se já estiver
export function alternarItem<T>(lista: T[], item: T){
    return lista.includes(item) ? lista.filter((outro) => outro !== item) : [...lista, item]
}
