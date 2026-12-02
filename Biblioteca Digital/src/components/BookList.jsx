import livros from "../data/livros";
import BookCard from "./BookCard";

function BookList({ pesquisa }) {
  const livrosFiltrados = livros.filter((livro) =>
    livro.titulo.toLowerCase().includes(pesquisa.toLowerCase()) ||
    livro.autor.toLowerCase().includes(pesquisa.toLowerCase())
  );

  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
    <div className="flex items-center justify-between mb-6">
  <h2 className="text-2xl font-bold text-slate-800">
    Livros disponíveis
  </h2>

  <span className="text-sm text-slate-500">
    {livrosFiltrados.length} livro(s)
  </span>
</div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {livrosFiltrados.map((livro) => (
          <BookCard key={livro.id} livro={livro} />
        ))}
      </div>

      {livrosFiltrados.length === 0 && (
        <p className="text-slate-500 text-center">
          Nenhum livro encontrado.
        </p>
      )}
    </section>
  );
}

export default BookList;