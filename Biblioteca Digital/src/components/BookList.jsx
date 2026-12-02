import livros from "../data/livros";
import BookCard from "./BookCard";

function BookList({ pesquisa, categoriaSelecionada }) {
  const livrosFiltrados = livros.filter((livro) => {
    const correspondePesquisa =
      livro.titulo.toLowerCase().includes(pesquisa.toLowerCase()) ||
      livro.autor.toLowerCase().includes(pesquisa.toLowerCase());

    const correspondeCategoria =
      categoriaSelecionada === "Todos" ||
      livro.categoria === categoriaSelecionada;

    return correspondePesquisa && correspondeCategoria;
  });

  return (
    <section id="livros" className="mx-auto max-w-6xl px-6 py-10">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold text-slate-800">
          Livros disponíveis
        </h2>

        <span className="text-sm text-slate-500">
          {livrosFiltrados.length} livro(s)
        </span>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {livrosFiltrados.map((livro) => (
          <BookCard key={livro.id} livro={livro} />
        ))}
      </div>

      {livrosFiltrados.length === 0 && (
        <p className="py-10 text-center text-slate-500">
          Nenhum livro encontrado.
        </p>
      )}
    </section>
  );
}

export default BookList;