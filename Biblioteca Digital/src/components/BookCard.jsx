function BookCard({ livro }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden">
      <img
        src={livro.imagem}
        alt={livro.titulo}
        className="w-full h-64 object-cover"
      />

      <div className="p-4">
        <h3 className="text-lg font-bold text-slate-800">
          {livro.titulo}
        </h3>

        <p className="text-sm text-slate-500 mt-1">
          {livro.autor}
        </p>

        <p className="text-sm text-slate-600 mt-3">
          {livro.descricao}
        </p>
      </div>
    </div>
  );
}

export default BookCard;