export default function Footer() {
  return (
    <footer className="mt-16 bg-slate-900 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-3">

        <div>
          <h2 className="text-xl font-bold">
            Biblioteca<span className="text-blue-400">Digital.</span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Um espaço para descobrir histórias, explorar conhecimentos
            e encontrar sua próxima leitura.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">Navegação</h3>

          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li>
              <a href="#" className="transition hover:text-blue-400">
                Início
              </a>
            </li>
            <li>
              <a href="#livros" className="transition hover:text-blue-400">
                Livros
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold">Sobre o projeto</h3>

          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            Projeto desenvolvido para apresentar uma biblioteca digital
            com organização e acesso facilitado aos livros.
          </p>
        </div>

      </div>

      <div className="border-t border-slate-800 px-6 py-5 text-center text-xs text-slate-500">
        © 2026 Biblioteca Digital. Todos os direitos reservados.
      </div>
    </footer>
  );
}