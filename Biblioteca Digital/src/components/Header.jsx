
function Header({ emprestimos, temaEscuro, alternarTema }) {
  return (
    <header className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-5 sm:px-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
            Biblioteca Digital
          </h1>
          <p className="hidden text-sm text-slate-500 dark:text-slate-400 sm:inline">
            Seu espaço de leitura e conhecimento
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="whitespace-nowrap text-sm font-semibold text-slate-700 dark:text-slate-200">
            Empréstimos ({emprestimos.length})
          </span>

          <button
            onClick={alternarTema}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:border-slate-700 dark:hover:bg-slate-800"
          >
            {temaEscuro ? "☀️ Claro" : "🌙 Escuro"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
