function SearchBar({ pesquisa, setPesquisa }) {
  return (
    <div className="w-full max-w-2xl mx-auto mt-8 px-4">
      <input
        type="text"
        value={pesquisa}
        onChange={(e) => setPesquisa(e.target.value)}
        placeholder="Pesquisar livros pelo título ou autor..."
        className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
      />
    </div>
  );
}

export default SearchBar;