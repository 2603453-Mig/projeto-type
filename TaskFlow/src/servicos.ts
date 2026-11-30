import type { Contagem, Prioridade, Status, Consulta } from "./tipos";
// ---------- filter e find: selecionar ----------
export function filtrarPorStatus(lista: Consulta[], status: Status): Consulta[] {
    return lista.filter((t) => t.status === status);
}
// Pesquisa sem diferenciar maiúsculas de minúsculas
export function pesquisarPorTitulo(lista: Consulta[], termo: string): Consulta[] {
    const procurado = termo.trim().toLowerCase();
    return lista.filter((t) => t.titulo.toLowerCase().includes(procurado));
}
// ---------- some e every: perguntas de sim ou não ----------
export function existeAltaPendente(lista: Consulta[]): boolean {
    return lista.some((t) => t.prioridade === "alta" && t.status === "confirmada");
}
export function todasConcluidas(lista: Consulta[]): boolean {
    return lista.length > 0 && lista.every((t) => t.status === "realizada");
}
// ---------- reduce: o painel calculado no navegador ----------
export function contarPorStatus(lista: Consulta[]): Contagem {
    return lista.reduce<Contagem>(
        (acumulador, t) => {
            acumulador[t.status]++;
            return acumulador; // não esqueça este return!
        },
        { marcada: 0, confirmada: 0, realizada: 0, cancelada: 0 }
    );
}
// ---------- sort: ordenar sem estragar o original ----------
const pesoPrioridade: Record<Prioridade, number> = { alta: 3, media: 2, baixa: 1 };
export function ordenarPorPrioridade(lista: Consulta[]): Consulta[] {
    return [...lista].sort(
        (a, b) => pesoPrioridade[b.prioridade] - pesoPrioridade[a.prioridade]
    );
}