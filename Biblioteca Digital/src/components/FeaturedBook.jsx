export default function FeaturedBook() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <div className="grid overflow-hidden rounded-2xl bg-blue-700 md:grid-cols-2">

        <div className="flex flex-col justify-center p-8 text-white sm:p-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">
            Destaque da semana
          </span>

          <h2 className="mt-4 text-3xl font-bold">
            Dom Casmurro
          </h2>

          <p className="mt-2 text-sm text-blue-100">
            Machado de Assis
          </p>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-blue-50">
            Uma das obras mais conhecidas da literatura brasileira.
            Acompanhe a narrativa de Bentinho e Capitu em uma história
            marcada por dúvidas, lembranças e interpretações.
          </p>

          <a
            href="#livros"
            className="mt-8 w-fit rounded-lg bg-white px-6 py-3 text-sm font-bold text-blue-700 transition hover:bg-blue-50"
          >
            Explorar catálogo
          </a>
        </div>

        <div className="flex min-h-64 items-center justify-center bg-blue-800 p-10">
          <div className="flex h-56 w-40 rotate-3 items-center justify-center rounded-md bg-amber-100 p-4 text-center shadow-2xl transition duration-300 hover:rotate-0">
            <div className="border border-amber-800/40 p-4">
              <span className="text-xs uppercase tracking-widest text-amber-900">
                Machado de Assis
              </span>

              <h3 className="mt-5 text-2xl font-serif font-bold text-amber-950">
                Dom Casmurro
              </h3>

              <p className="mt-5 text-xs text-amber-900">
                Literatura brasileira
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}