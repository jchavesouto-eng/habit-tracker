import { useState } from "react";
import type { FormEvent } from "react";
import type { Frequencia, NovoHabito } from "../types";

interface HabitoFormProps {
  onAdd: (novo: NovoHabito) => void;
}

function HabitoForm({ onAdd }: HabitoFormProps) {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [frequencia, setFrequencia] = useState<Frequencia>("diario");

  function handleSubmit(e: FormEvent) {
    e.preventDefault(); // não recarrega a página

    if (nome.trim() === "") return; // validação simples

    onAdd({
      nome: nome.trim(),
      descricao: descricao.trim() === "" ? undefined : descricao.trim(),
      frequencia,
    });

    setNome("");
    setDescricao("");
    setFrequencia("diario");
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        placeholder="Novo hábito (ex.: Beber 2L de água)"
        aria-label="Nome do hábito"
      />
      <input
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
        placeholder="Descrição (opcional)"
        aria-label="Descrição do hábito"
      />
      <select
        value={frequencia}
        onChange={(e) => setFrequencia(e.target.value as Frequencia)}
        aria-label="Frequência"
      >
        <option value="diario">Diário</option>
        <option value="semanal">Semanal</option>
      </select>
      <button type="submit">Adicionar hábito</button>
    </form>
  );
}

export default HabitoForm;
