export default function Hero() {
  return (
    <section className="overflow-hidden bg-slate-900 text-white">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:py-28">

        <div>
          <span className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">
            Explore novos mundos
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Sua próxima história começa aqui.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-300">
            Descubra livros, conheça novos autores e encontre
            histórias que despertam sua imaginação.
          </p>

          <a
            href="#livros"
            className="mt-8 inline-block rounded-lg bg-blue-600 px-7 py-3 font-semibold transition hover:bg-blue-500"
          >
            Explorar livros
          </a>
        </div>

        <div className="flex justify-center">
          <div className="flex h-64 w-64 items-center justify-center rounded-full bg-blue-500/10 sm:h-80 sm:w-80">
            <span className="text-8xl sm:text-9xl">📚</span>
          </div>
        </div>

      </div>
    </section>
  );
}