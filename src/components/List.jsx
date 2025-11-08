import React from "react";
import { useLocalStorage } from "../data/localStorage";
import "../components/List.css"

export default function List() {
  const [pokemons, setPokemons] = useLocalStorage("pokemons", []);

  const excluirPokemon = (index) => {
    const novaLista = pokemons.filter((_, i) => i !== index);
    setPokemons(novaLista);
  };

  if (pokemons.length === 0) {
    return <p className="status">Nenhum Pokémon cadastrado!</p>;
  }

  return (
    <div className="lista">
      <h2>Pokémons Cadastrados</h2>
      <ul>
        {pokemons.map((poke, index) => (
          <li key={index}>
            <div className="pokemon">
              <img src={poke.imagem} alt={poke.nome} className="poke-img" />
              <div>
                <strong>{poke.nome}</strong> | {poke.tipo}
                <p>{poke.descricao}</p>
                <span>Poder: {poke.poder}</span>
              </div>
            </div>
            <button
              className="excluir"
              onClick={() => excluirPokemon(index)}
            >
              X
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
