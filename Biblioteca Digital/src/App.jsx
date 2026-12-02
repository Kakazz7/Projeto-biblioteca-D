import { useState } from "react";

import Header from "./components/Header";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import Footer from "./components/Footer";

function App() {
  const [pesquisa, setPesquisa] = useState("");

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <Header />

      <SearchBar
        pesquisa={pesquisa}
        setPesquisa={setPesquisa}
      />

      <BookList pesquisa={pesquisa} />

      <div className="mt-auto">
        <Footer />
      </div>
    </div>
  );
}

export default App;