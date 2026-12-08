
import BookCard from "./BookCard";

function BookGrid({ books, emprestimos, emprestar, consultar, consultas }) {
  if (books.length === 0) {
    return (
      <p className="py-10 text-center text-slate-500 dark:text-slate-400">
        Nenhum livro encontrado.
      </p>
    );
  }

  return (
    <section className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
      {books.map((book) => (
        <BookCard
          key={book.id}
          book={book}
          emprestado={emprestimos.some(
            (item) => item.id === book.id
          )}
          emprestar={emprestar}
          consultar={consultar}
          consultaStatus={consultas[book.id]}
        />
      ))}
    </section>
  );
}

export default BookGrid;
