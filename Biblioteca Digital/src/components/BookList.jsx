import livros from "../data/livros";
import BookCard from "./BookCard";

function BookList({ pesquisa, categoriaSelecionada })
 {
  const livrosFiltrados = livros.filter((livro) => {
    const correspondePesquisa =
  livro.titulo.toLowerCase().includes(pesquisa.toLowerCase()) ||
  livro.autor.toLowerCase().includes(pesquisa.toLowerCase()) ||
  livro.categoria.toLowerCase().includes(pesquisa.toLowerCase())

    const correspondeCategoria =
      categoriaSelecionada === "Todos" ||
      livro.categoria === categoriaSelecionada;

    return correspondePesquisa && correspondeCategoria;
  });

  return (
    <section id="livros" className="mx-auto max-w-6xl px-6 py-10">
    <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
  <div>
    
    <div>
  <h2 className="text-2xl font-bold text-slate-800">
    Livros disponíveis
  </h2>

  <p className="mt-1 text-sm text-slate-500">
    Nosso catálogo possui {livros.length} livros cadastrados.
  </p>
  </div>

    <p className="mt-1 text-sm text-slate-500">
      Explore nosso catálogo e encontre sua próxima leitura.
    </p>
  </div>

  <span className="w-fit rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
    {livrosFiltrados.length} resultado(s)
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