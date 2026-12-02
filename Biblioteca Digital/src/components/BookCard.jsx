import { useEffect, useState } from "react";
import BookCover from "./BookCover";

export default function BookCard({ livro }) {
  const [detalhesAberto, setDetalhesAberto] = useState(false);

  const [favorito, setFavorito] = useState(() => {
    return localStorage.getItem(`favorito-${livro.id}`) === "true";
  });

  useEffect(() => {
    localStorage.setItem(`favorito-${livro.id}`, favorito);
  }, [favorito, livro.id]);

  useEffect(() => {
    if (!detalhesAberto) return;

    document.body.style.overflow = "hidden";

    function fecharComEsc(event) {
      if (event.key === "Escape") {
        setDetalhesAberto(false);
      }
    }

    window.addEventListener("keydown", fecharComEsc);

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", fecharComEsc);
    };
  }, [detalhesAberto]);

  return (
    <>
      <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-blue-300 hover:shadow-xl">
        <div className="relative bg-slate-50 p-6">
          <button
            onClick={() => setFavorito(!favorito)}
            className="absolute left-5 top-5 z-10 rounded-full bg-white p-2 text-xl shadow-sm transition hover:scale-110"
          >
            {favorito ? "❤️" : "🤍"}
          </button>

          <span className="absolute right-5 top-5 rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
            {livro.categoria}
          </span>

          <BookCover titulo={livro.titulo} />
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-700">
            {livro.titulo}
          </h3>

          <p className="mt-1 text-sm text-slate-500">
            {livro.autor}
          </p>

          <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-600">
            {livro.descricao}
          </p>

          <button
            onClick={() => setDetalhesAberto(true)}
            className="mt-6 w-full rounded-xl bg-slate-900 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-600"
          >
            Ver detalhes
          </button>
        </div>
      </article>

      {detalhesAberto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm"
          onClick={() => setDetalhesAberto(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between">
              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                {livro.categoria}
              </span>

              <button
                onClick={() => setDetalhesAberto(false)}
                className="text-2xl text-slate-400 hover:text-slate-800"
              >
                ×
              </button>
            </div>

            <div className="my-6 flex justify-center">
              <BookCover titulo={livro.titulo} />
            </div>

            <h2 className="text-2xl font-bold text-slate-900">
              {livro.titulo}
            </h2>

            <button
              onClick={() => setFavorito(!favorito)}
              className="mt-3 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              {favorito ? "❤️ Remover dos favoritos" : "🤍 Adicionar aos favoritos"}
            </button>

            <p className="mt-3 text-sm text-slate-500">
              Autor: {livro.autor}
            </p>

            <p className="mt-5 leading-relaxed text-slate-600">
              {livro.descricao}
            </p>

            <div className="mt-5 flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-green-500"></span>
              <span className="text-sm font-semibold text-green-700">
                {livro.disponibilidade}
              </span>
            </div>

            <button
              onClick={() => setDetalhesAberto(false)}
              className="mt-7 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Fechar detalhes
            </button>
          </div>
        </div>
      )}
    </>
  );
}