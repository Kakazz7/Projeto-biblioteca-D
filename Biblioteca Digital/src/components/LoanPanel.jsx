
import { emit } from "../lib/eventBus";

function LoanPanel({ emprestimos, devolver }) {
  function handleDevolver(book) {
    devolver(book.id);

    emit({
      type: "Devolução realizada",
      message: `Livro devolvido: ${book.title}`,
      date: new Date().toLocaleTimeString(),
    });
  }

  return (
    <section className="my-10">
      <h2 className="mb-4 text-xl font-bold text-slate-900 dark:text-white">
        Meus empréstimos
      </h2>

      <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h3 className="mb-4 font-semibold text-slate-900 dark:text-white">
          Livros emprestados ({emprestimos.length})
        </h3>

        {emprestimos.length === 0 ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Você ainda não possui livros emprestados.
          </p>
        ) : (
          <ul className="space-y-3">
            {emprestimos.map((book) => (
              <li
                key={book.id}
                className="flex flex-col justify-between gap-3 rounded-lg border border-slate-200 p-3 sm:flex-row sm:items-center dark:border-slate-700"
              >
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white">
                    {book.title}
                  </p>

                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {book.author}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleDevolver(book)}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  Devolver
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default LoanPanel;
