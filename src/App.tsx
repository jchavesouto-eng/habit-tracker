import { useEffect, useState } from "react";
import type { Filtro, Habito, NovoHabito } from "./types";
import Cabecalho from "./components/Cabecalho";
import Filtros from "./components/Filtros";
import HabitoForm from "./components/HabitoForm";
import HabitoItem from "./components/HabitoItem";
import { feitoNoPeriodo, hojeISO, inicioDaSemana } from "./utils";
import "./App.css";

const CHAVE = "for-good-habitos";

// Lê os hábitos salvos no navegador (ou começa com a lista vazia)
function carregarHabitos(): Habito[] {
  try {
    const salvo = localStorage.getItem(CHAVE);
    const dados: unknown = salvo ? JSON.parse(salvo) : [];
    return Array.isArray(dados) ? (dados as Habito[]) : [];
  } catch {
    return [];
  }
}

function App() {
  const [habitos, setHabitos] = useState<Habito[]>(carregarHabitos);
  const [filtro, setFiltro] = useState<Filtro>("todos");

  const hoje = hojeISO();
  const feitos = habitos.filter((h) => feitoNoPeriodo(h, hoje)).length;

  const visiveis = habitos.filter(
    (h) => filtro === "todos" || (filtro === "feitos") === feitoNoPeriodo(h, hoje)
  );

  // Efeito 1: salva a lista sempre que ela muda
  useEffect(() => {
    localStorage.setItem(CHAVE, JSON.stringify(habitos));
  }, [habitos]);

  // Efeito 2: mostra o progresso no título da aba
  useEffect(() => {
    document.title = `For Good ${feitos}/${habitos.length}`;
  }, [feitos, habitos.length]);

  function handleAdd(novo: NovoHabito) {
    const habito: Habito = { id: Date.now(), concluidoEm: [], ...novo };
    setHabitos([...habitos, habito]);
  }

  function handleToggle(id: number) {
    setHabitos(
      habitos.map((h) => {
        if (h.id !== id) return h;

        if (feitoNoPeriodo(h, hoje)) {
          // Desmarcar: tira as datas do período atual (hoje ou a semana)
          const inicio = h.frequencia === "diario" ? hoje : inicioDaSemana(hoje);
          return {
            ...h,
            concluidoEm: h.concluidoEm.filter((d) => d < inicio || d > hoje),
          };
        }
        // Marcar: registra a data de hoje
        return { ...h, concluidoEm: [...h.concluidoEm, hoje] };
      })
    );
  }

  function handleRemover(id: number) {
    setHabitos(habitos.filter((h) => h.id !== id));
  }

  return (
    <main className="app">
      <Cabecalho feitos={feitos} total={habitos.length} />

      <HabitoForm onAdd={handleAdd} />

      {habitos.length > 0 && <Filtros filtro={filtro} onChange={setFiltro} />}

      {habitos.length === 0 && (
        <p className="vazio">Nenhum hábito ainda. Adicione o primeiro acima.</p>
      )}

      {habitos.length > 0 && visiveis.length === 0 && (
        <p className="vazio">Nenhum hábito neste filtro.</p>
      )}

      <ul className="lista">
        {visiveis.map((h) => (
          <HabitoItem
            key={h.id}
            habito={h}
            hoje={hoje}
            onToggle={handleToggle}
            onRemover={handleRemover}
          />
        ))}
      </ul>
    </main>
  );
}

export default App;