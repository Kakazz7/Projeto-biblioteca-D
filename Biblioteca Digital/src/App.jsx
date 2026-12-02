import { useState } from "react";

import Header from "./components/Header";
import Hero from "./components/Hero";
import SectionTitle from "./components/SectionTitle";
import FeaturedBook from "./components/FeaturedBook";
import FilterBar from "./components/FilterBar";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import Footer from "./components/Footer";

function App() {
  const [pesquisa, setPesquisa] = useState("");
  const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");

  return (
    <div className="flex min-h-screen flex-col bg-slate-100">
      <Header />

      <Hero />

      <SectionTitle />

      <FeaturedBook />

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