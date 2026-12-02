export default function SearchBar({ pesquisa, setPesquisa }) {
  return (
    <div className="mx-auto w-full max-w-3xl px-6">
      <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 shadow-sm transition focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100">
        <span className="text-xl">🔎</span>

        <input
          type="text"
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
          placeholder="Pesquise por título, autor ou categoria..."
          className="w-full bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400"
        />

        {pesquisa && (
          <button
            onClick={() => setPesquisa("")}
            className="shrink-0 text-sm font-semibold text-blue-600 transition hover:text-blue-800"
          >
            Limpar
          </button>
        )}
      </div>
    </div>
  );
}