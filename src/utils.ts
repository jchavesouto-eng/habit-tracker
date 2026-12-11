import type { Habito } from "./types";

// Converte uma Date para "AAAA-MM-DD" usando o dia local do usuário
export function paraISO(data: Date): string {
  const ano = data.getFullYear();
  const mes = String(data.getMonth() + 1).padStart(2, "0");
  const dia = String(data.getDate()).padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

export function hojeISO(): string {
  return paraISO(new Date());
}

export function adicionarDias(iso: string, dias: number): string {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return paraISO(new Date(ano, mes - 1, dia + dias));
}

// A semana começa no domingo
export function inicioDaSemana(iso: string): string {
  const [ano, mes, dia] = iso.split("-").map(Number);
  const diaDaSemana = new Date(ano, mes - 1, dia).getDay(); // domingo = 0
  return adicionarDias(iso, -diaDaSemana);
}

// Hábito diário: feito se marcou hoje. Semanal: feito se marcou nesta semana.
export function feitoNoPeriodo(habito: Habito, hoje: string): boolean {
  if (habito.frequencia === "diario") {
    return habito.concluidoEm.includes(hoje);
  }
  const inicio = inicioDaSemana(hoje);
  return habito.concluidoEm.some((d) => d >= inicio && d <= hoje);
}

// Dias seguidos (só para hábitos diários)
export function calcularSequencia(habito: Habito, hoje: string): number {
  if (habito.frequencia !== "diario") return 0;

  let dia = habito.concluidoEm.includes(hoje) ? hoje : adicionarDias(hoje, -1);
  let total = 0;
  while (habito.concluidoEm.includes(dia)) {
    total++;
    dia = adicionarDias(dia, -1);
  }
  return total;
}

// Mostra uma data "AAAA-MM-DD" como "DD-MM-AAAA"
export function formatarData(iso: string): string {
  const [ano, mes, dia] = iso.split("-");
  return `${dia}-${mes}-${ano}`;
}