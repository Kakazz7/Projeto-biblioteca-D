import { useState } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import FilterBar from "./components/FilterBar";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import Footer from "./components/Footer";

function App() {
  const [pesquisa, setPesquisa] = useState("");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <Header />
      <Hero />

      <FilterBar
        categoriaSelecionada={categoriaSelecionada}
        setCategoriaSelecionada={setCategoriaSelecionada}
      />

      <SearchBar
        pesquisa={pesquisa}
        setPesquisa={setPesquisa}
      />

      <BookList
        pesquisa={pesquisa}
        categoriaSelecionada={categoriaSelecionada}
      />

      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
}

export default App;