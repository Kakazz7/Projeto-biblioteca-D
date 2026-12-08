
function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 py-8 sm:flex-row sm:items-center sm:px-6">
        <div>
          <h2 className="font-bold text-slate-900 dark:text-white">
            Biblioteca Digital
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Conhecimento e leitura ao seu alcance.
          </p>
        </div>

        <div className="text-sm text-slate-600 dark:text-slate-300">
          <p className="font-semibold">Horário de funcionamento</p>
          <p>Segunda a sexta: 8h às 18h</p>
          <p>Sábado: 8h às 12h</p>
        </div>

        <div className="flex gap-4 text-sm">
          <a
            href="#catalogo"
            className="text-slate-600 hover:text-blue-600 dark:text-slate-300"
          >
            Catálogo
          </a>

          <a
            href="#emprestimos"
            className="text-slate-600 hover:text-blue-600 dark:text-slate-300"
          >
            Empréstimos
          </a>
        </div>
      </div>

      <div className="border-t border-slate-200 py-4 text-center text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
        © 2026 Biblioteca Digital. Todos os direitos reservados.
      </div>
    </footer>
  );
}

export default Footer;
