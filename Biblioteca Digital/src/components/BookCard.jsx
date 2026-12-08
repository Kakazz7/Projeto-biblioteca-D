<<<<<<< HEAD
import BookCover from "./BookCover";

export default function BookCard({ livro }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl">
      <div className="relative p-5">
        <span className="absolute right-5 top-5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
          {livro.categoria}
        </span>

        <BookCover titulo={livro.titulo} />
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5">
        <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600">
          {livro.titulo}
        </h3>

        <p className="mt-1 text-sm text-slate-500">
          {livro.autor}
        </p>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
          {livro.descricao}
        </p>

        <button className="mt-5 w-full rounded-lg bg-slate-900 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-600">
          Ver detalhes
        </button>
=======

import { emit } from "../lib/eventBus";

function BookCard({ book, emprestado, emprestar, consultar, consultaStatus }) {
  const { title, author, genre, pages, available, cover } = book;

  function handleEmprestar() {
    emprestar(book);

    emit({
      type: "Empréstimo realizado",
      message: `Livro emprestado: ${title}`,
      date: new Date().toLocaleTimeString(),
    });
  }

  return (
    <article className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
      <div className="flex h-64 items-center justify-center overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={cover}
          alt={`Capa do livro ${title}`}
          className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
        />
      </div>

      <div className="space-y-3 p-5">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            {title}
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            {author}
          </p>
        </div>

        <div className="space-y-1 text-sm text-slate-600 dark:text-slate-300">
          <p>Gênero: {genre}</p>
          <p>Páginas: {pages}</p>
          <p className="font-medium">
            {emprestado
              ? "Emprestado"
              : available
                ? "Disponível"
                : "Indisponível"}
          </p>
        </div>

        {consultaStatus === "loading" && <p>Consultando...</p>}

        {consultaStatus === "available" && (
          <p className="text-sm font-medium text-green-600">
            Disponível para empréstimo
          </p>
        )}

        {consultaStatus === "unavailable" && (
          <p className="text-sm font-medium text-red-500">
            Indisponível no momento
          </p>
        )}

        <div className="space-y-2 pt-2">
          <button
            disabled={!available || emprestado}
            onClick={handleEmprestar}
            className="w-full rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {emprestado
              ? "Emprestado"
              : available
                ? "Emprestar"
                : "Indisponível"}
          </button>

          <button
            onClick={() => consultar(book)}
            disabled={consultaStatus === "loading"}
            className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm dark:border-slate-700 dark:text-slate-200"
          >
            {consultaStatus === "loading"
              ? "Consultando..."
              : "Consultar disponibilidade"}
          </button>
        </div>
>>>>>>> 827cdf4 (Restruturando o cod, nn tinha visto o doc da terefa, fui pelo tutorial kkk)
      </div>
    </article>
  );
}

export default BookCard;
