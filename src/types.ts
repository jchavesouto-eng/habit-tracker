export type Frequencia = "diario" | "semanal";

export interface Habito {
  id: number;
  nome: string;
  descricao?: string; // opcional
  frequencia: Frequencia;
  concluidoHoje: boolean;
}

// Dados que o formulário envia (o id e o "concluído" são criados no App)
export interface NovoHabito {
  nome: string;
  descricao?: string;
  frequencia: Frequencia;
}
