
import { useState } from "react";

import { books, genres } from "./data/books";

import Header from "./components/Header";
<<<<<<< HEAD
import Hero from "./components/Hero";
=======
>>>>>>> 827cdf4 (Restruturando o cod, nn tinha visto o doc da terefa, fui pelo tutorial kkk)
import FilterBar from "./components/FilterBar";
import BookGrid from "./components/BookGrid";
import LoanPanel from "./components/LoanPanel";
import ReservationForm from "./components/ReservationForm";
import ActivityPanel from "./components/ActivityPanel";
import Footer from "./components/Footer";

import { emit } from "./lib/eventBus";

function App() {
  const [generoAtivo, setGeneroAtivo] = useState("Todos");
  const [emprestimos, setEmprestimos] = useState([]);
  const [temaEscuro, setTemaEscuro] = useState(false);
  const [consultas, setConsultas] = useState({});

  // Filtrar livros por gênero
  const livrosFiltrados =
    generoAtivo === "Todos"
      ? books
      : books.filter((book) => book.genre === generoAtivo);

  // Emprestar livro
  function emprestar(book) {
    if (!book.available) return;

    setEmprestimos((anterior) => {
      if (anterior.some((item) => item.id === book.id)) {
        return anterior;
      }

      return [...anterior, book];
    });
  }

  // Devolver livro
  function devolver(id) {
    setEmprestimos((anterior) =>
      anterior.filter((book) => book.id !== id)
    );
  }

  // Consultar disponibilidade
  function consultar(book) {
    if (consultas[book.id] === "loading") return;

    setConsultas((anterior) => ({
      ...anterior,
      [book.id]: "loading",
    }));

    new Promise((resolve) => {
      setTimeout(() => {
        const estaEmprestado = emprestimos.some(
          (item) => item.id === book.id
        );

        resolve(book.available && !estaEmprestado);
      }, 1500);
    }).then((disponivel) => {
      const status = disponivel ? "available" : "unavailable";

      setConsultas((anterior) => ({
        ...anterior,
        [book.id]: status,
      }));

      emit({
        type: "Consulta concluída",
        message: `${book.title}: ${
          disponivel
            ? "Disponível para empréstimo"
            : "Indisponível no momento"
        }`,
        date: new Date().toLocaleTimeString(),
      });
    });
  }

  // Alternar tema
  function alternarTema() {
    setTemaEscuro((anterior) => !anterior);
  }

  return (
<<<<<<< HEAD
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <Header />
      <Hero />

      <FilterBar
        categoriaSelecionada={categoriaSelecionada}
        setCategoriaSelecionada={setCategoriaSelecionada}
      />
=======
    <div className={temaEscuro ? "dark" : ""}>
      <div className="min-h-screen bg-white text-slate-900 transition-colors dark:bg-slate-950 dark:text-white">
        <Header
          emprestimos={emprestimos}
          temaEscuro={temaEscuro}
          alternarTema={alternarTema}
        />

        <main className="mx-auto max-w-7xl px-4 sm:px-6">
          <FilterBar
            genres={genres}
            generoAtivo={generoAtivo}
            setGeneroAtivo={setGeneroAtivo}
          />

          <section id="catalogo" className="py-4">
            <h2 className="mb-6 text-2xl font-bold">
              Catálogo de livros
            </h2>

            <BookGrid
              books={livrosFiltrados}
              emprestimos={emprestimos}
              emprestar={emprestar}
              consultar={consultar}
              consultas={consultas}
            />
          </section>

          <div id="emprestimos">
            <LoanPanel
              emprestimos={emprestimos}
              devolver={devolver}
            />
          </div>
>>>>>>> 827cdf4 (Restruturando o cod, nn tinha visto o doc da terefa, fui pelo tutorial kkk)

          <ReservationForm />

          <ActivityPanel />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
