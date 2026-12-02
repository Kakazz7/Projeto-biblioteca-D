export default function SectionTitle() {
  return (
    <div className="mx-auto max-w-6xl px-6 pt-12">
      <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
        Nossa coleção
      </span>

      <h2 className="mt-3 text-3xl font-bold text-slate-900">
        Encontre seu próximo livro
      </h2>

      <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-500">
        Explore diferentes gêneros literários e descubra novas histórias
        disponíveis em nossa biblioteca.
      </p>

      <div className="mt-8 flex flex-wrap gap-8 border-y border-slate-200 py-5">
        <div>
          <p className="text-2xl font-bold text-slate-900">06</p>
          <span className="text-xs uppercase tracking-wider text-slate-500">
            Livros disponíveis
          </span>
        </div>

        <div>
          <p className="text-2xl font-bold text-slate-900">04</p>
          <span className="text-xs uppercase tracking-wider text-slate-500">
            Categorias
          </span>
        </div>

        <div>
          <p className="text-2xl font-bold text-slate-900">100%</p>
          <span className="text-xs uppercase tracking-wider text-slate-500">
            Acesso digital
          </span>
        </div>
      </div>

      <div className="mt-6 h-1 w-16 rounded-full bg-blue-600"></div>
    </div>
  );
}