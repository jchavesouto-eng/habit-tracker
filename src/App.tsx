import { useEffect, useState } from "react";
import type { Habito, NovoHabito } from "./types";
import Cabecalho from "./components/Cabecalho";
import HabitoForm from "./components/HabitoForm";
import HabitoItem from "./components/HabitoItem";
import "./App.css";

const CHAVE = "habitos-gep";

// Lê os hábitos salvos no navegador (ou começa com a lista vazia)
function carregarHabitos(): Habito[] {
  try {
    const salvo = localStorage.getItem(CHAVE);
    return salvo ? (JSON.parse(salvo) as Habito[]) : [];
  } catch {
    return [];
  }
}

function App() {
  const [habitos, setHabitos] = useState<Habito[]>(carregarHabitos);

  const feitos = habitos.filter((h) => h.concluidoHoje).length;

  // Efeito 1: salva a lista sempre que ela muda
  useEffect(() => {
    localStorage.setItem(CHAVE, JSON.stringify(habitos));
  }, [habitos]);

  // Efeito 2: mostra o progresso no título da aba
  useEffect(() => {
    document.title = `Hábitos ${feitos}/${habitos.length}`;
  }, [feitos, habitos.length]);

  function handleAdd(novo: NovoHabito) {
    const habito: Habito = { id: Date.now(), concluidoHoje: false, ...novo };
    setHabitos([...habitos, habito]);
  }

  function handleToggle(id: number) {
    setHabitos(
      habitos.map((h) =>
        h.id === id ? { ...h, concluidoHoje: !h.concluidoHoje } : h
      )
    );
  }

  function handleRemover(id: number) {
    setHabitos(habitos.filter((h) => h.id !== id));
  }

  function handleNovoDia() {
    setHabitos(habitos.map((h) => ({ ...h, concluidoHoje: false })));
  }

  return (
    <main className="app">
      <Cabecalho feitos={feitos} total={habitos.length} />

      <HabitoForm onAdd={handleAdd} />

      {habitos.length === 0 && (
        <p className="vazio">Nenhum hábito ainda. Adicione o primeiro acima.</p>
      )}

      <ul className="lista">
        {habitos.map((h) => (
          <HabitoItem
            key={h.id}
            habito={h}
            onToggle={handleToggle}
            onRemover={handleRemover}
          />
        ))}
      </ul>

      {habitos.length > 0 && (
        <button className="novo-dia" onClick={handleNovoDia}>
          Começar novo dia
        </button>
      )}
    </main>
  );
}

export default App;
