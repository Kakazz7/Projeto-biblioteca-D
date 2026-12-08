
import { useEffect, useState } from "react";
import { subscribe } from "../lib/eventBus";

function ActivityPanel() {
  const [atividades, setAtividades] = useState([]);

  useEffect(() => {
    const unsubscribe = subscribe((event) => {
      setAtividades((anterior) => [
        {
          ...event,
          id: `${Date.now()}-${Math.random()}`,
        },
        ...anterior,
      ].slice(0, 5));
    });

    return () => {
      unsubscribe();
    };
  }, []);

  return (
    <section className="my-10">
      <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
        Atividade recente
      </h2>

      <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        {atividades.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Nenhuma atividade registrada ainda.
          </p>
        ) : (
          <ul className="space-y-4">
            {atividades.map((atividade) => (
              <li
                key={atividade.id}
                className="border-b border-slate-100 pb-3 last:border-0 dark:border-slate-800"
              >
                <p className="font-medium text-slate-800 dark:text-white">
                  {atividade.type}
                </p>

                <p className="text-sm text-slate-600 dark:text-slate-300">
                  {atividade.message}
                </p>

                <span className="text-xs text-slate-400">
                  {atividade.date}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default ActivityPanel;
