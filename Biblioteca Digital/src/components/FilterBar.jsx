
import { emit } from "../lib/eventBus";

function FilterBar({ genres, generoAtivo, setGeneroAtivo }) {
  function selecionarGenero(genre) {
    setGeneroAtivo(genre);

    emit({
      type: "Filtro aplicado",
      message: `Filtro selecionado: ${genre}`,
      date: new Date().toLocaleTimeString(),
    });
  }

  return (
    <section className="py-6">
      <h2 className="mb-4 text-lg font-bold text-slate-900 dark:text-white">
        Explore por gênero
      </h2>

      <div className="flex flex-wrap gap-2">
        {genres.map((genre) => (
          <button
            key={genre}
            type="button"
            aria-pressed={generoAtivo === genre}
            onClick={() => selecionarGenero(genre)}
            className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 ${
              generoAtivo === genre
                ? "border-blue-600 bg-blue-600 text-white"
                : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            }`}
          >
            {genre}
          </button>
        ))}
      </div>
    </section>
  );
}

export default FilterBar;
