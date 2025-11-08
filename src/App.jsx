import React, { useState } from "react";
import Form from "./components/Form";
import List from "./components/List";
import "./App.css";

export default function App() {
  const [pagina, setPagina] = useState("form");

  return (
    <div className="container">
      {pagina === "form" ? (
        <>
          <Form />
          <button className="btn-ver" onClick={() => setPagina("lista")}>
            Ver pokémons
          </button>
        </>
      ) : (
        <>
          <List />
          <button className="btn-voltar" onClick={() => setPagina("form")}>
            Voltar
          </button>
        </>
      )}
    </div>
  );
}