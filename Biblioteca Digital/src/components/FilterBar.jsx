const categorias = [
  "Todos",
  "Romance",
  "Aventura",
  "Ficção",
  "Literatura",
];

export default function FilterBar({ categoriaSelecionada, setCategoriaSelecionada }) {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 px-6 py-8">
      {categorias.map((categoria) => (
        <button
          key={categoria}
          onClick={() => setCategoriaSelecionada(categoria)}
          className={`border px-5 py-2 text-xs font-medium uppercase tracking-wider transition-colors ${
            categoriaSelecionada === categoria
              ? "border-blue-500 text-blue-600"
              : "border-slate-300 text-slate-600 hover:border-blue-500 hover:text-blue-600"
          }`}
        >
          {categoria}
        </button>
      ))}
    </div>
  );
}