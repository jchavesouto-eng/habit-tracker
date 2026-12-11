export type Frequencia = "diario" | "semanal";
export type Filtro = "todos" | "pendentes" | "feitos";

export interface Habito {
  id: number;
  nome: string;
  descricao?: string; // opcional
  frequencia: Frequencia;
  concluidoEm: string[]; // datas no formato "2026-12-09"
}

// Dados que o formulário envia (o id e o histórico são criados no App)
export interface NovoHabito {
  nome: string;
  descricao?: string;
  frequencia: Frequencia;
}