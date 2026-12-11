import type { CSSProperties } from "react";

interface CabecalhoProps {
  feitos: number;
  total: number;
}

function Cabecalho({ feitos, total }: CabecalhoProps) {
  const porcentagem = total === 0 ? 0 : Math.round((feitos / total) * 100);
  const data = new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  let mensagem = "Adicione seu primeiro hábito para começar.";
  if (total > 0 && feitos === total) {
    mensagem = "Tudo feito por hoje. Bom trabalho!";
  } else if (total > 0) {
    mensagem = `Faltam ${total - feitos} para fechar o dia.`;
  }

  return (
    <header className="cabecalho">
      <div
        className="anel"
        style={{ "--pct": porcentagem } as CSSProperties}
        role="img"
        aria-label={`${porcentagem}% concluído`}
      >
        <span className="anel-miolo">{porcentagem}%</span>
      </div>

      <div>
        <p className="data">{data}</p>
        <h1>For Good</h1>
        <p className="mensagem">{mensagem}</p>
      </div>
    </header>
  );
}

export default Cabecalho;