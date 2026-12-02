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
      </div>
    </article>
  );
}