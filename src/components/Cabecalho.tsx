interface CabecalhoProps {
  feitos: number;
  total: number;
}

function Cabecalho({ feitos, total }: CabecalhoProps) {
  const porcentagem = total === 0 ? 0 : Math.round((feitos / total) * 100);

  return (
    <header className="cabecalho">
      <h1>For Good</h1>
      <p className="progresso-texto">
        {feitos} de {total} concluídos hoje ({porcentagem}%)
      </p>
      <div className="barra">
        <div className="barra-preenchida" style={{ width: `${porcentagem}%` }} />
      </div>
    </header>
  );
}

export default Cabecalho;
