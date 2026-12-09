import type { Habito } from "../types";

interface HabitoItemProps {
  habito: Habito;
  onToggle: (id: number) => void;
  onRemover: (id: number) => void;
}

function HabitoItem({ habito, onToggle, onRemover }: HabitoItemProps) {
  return (
    <li className={habito.concluidoHoje ? "habito feito" : "habito"}>
      <input
        type="checkbox"
        checked={habito.concluidoHoje}
        onChange={() => onToggle(habito.id)}
        aria-label={`Concluir ${habito.nome}`}
      />

      <div className="habito-info">
        <strong>{habito.nome}</strong>
        {habito.descricao && <span>{habito.descricao}</span>}
      </div>

      <span className="etiqueta">
        {habito.frequencia === "diario" ? "Diário" : "Semanal"}
      </span>

      <button
        className="remover"
        onClick={() => onRemover(habito.id)}
        aria-label={`Remover ${habito.nome}`}
      >
        Remover
      </button>
    </li>
  );
}

export default HabitoItem;
