import React, { useState, useEffect } from "react";
import { useLocalStorage } from "../data/localStorage";
import "./Form.css";

export default function Form() {
  const [nome, setNome] = useState("");
  const [tipo, setTipo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [poder, setPoder] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [pokemons, setPokemons] = useLocalStorage("pokemons", []);
  const [pokemonIndex, setPokemonIndex] = useState(1);
  const [imagem, setImagem] = useState("");

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonIndex}`)
      .then((res) => res.json())
      .then((data) => {
        const sprite =
          data.sprites.versions["generation-v"]["black-white"].animated
            .front_default ||
          data.sprites.front_default ||
          "";
        setImagem(sprite);
      })
      .catch(() => setImagem(""));
  }, [pokemonIndex]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nome || !tipo || !descricao || !poder || !imagem) {
      setMensagem("Preencha todos os campos!");
      return;
    }

    const novoPokemon = { nome, tipo, descricao, poder, imagem };
    setPokemons([...pokemons, novoPokemon]);

    setMensagem("Pokémon cadastrado!");
    setNome("");
    setTipo("");
    setDescricao("");
    setPoder("");
  };

  const handleProximo = () => {
    setPokemonIndex((prev) => (prev >= 649 ? 1 : prev + 1));
  };

  const handleAnterior = () => {
    setPokemonIndex((prev) => (prev <= 1 ? 649 : prev - 1));
  };

  return (
    <div className="container-form">
      <img className="img-logo" src="../src/assets/LogoPokemon.png" alt="" />
      <form onSubmit={handleSubmit}>
        <label>Nome do Pokémon:</label>
        <input
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          placeholder="Digite o nome"
        />

        <label>Tipo:</label>
        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="">Selecione um tipo</option>
          <option value="Fogo">🔥 Fogo</option>
          <option value="Água">💧 Água</option>
          <option value="Grama">🌱 Grama</option>
          <option value="Elétrico">⚡ Elétrico</option>
          <option value="Psíquico">🧠 Psíquico</option>
          <option value="Pedra">🗻Pedra</option>
        </select>

        <label>Descrição:</label>
        <textarea
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          placeholder="Descreva o Pokémon"
        />

        <label>Poder (0 a 100):</label>
        <input
          type="number"
          min="0"
          max="100"
          value={poder}
          onChange={(e) => setPoder(e.target.value)}
          placeholder="Digite o poder"
        />

        <div className="seletor-img">
          <button type="button" onClick={handleAnterior}>
            ⭠
          </button>
          {imagem && <img src={imagem} alt="preview" className="poke-img" />}
          <button type="button" onClick={handleProximo}>
            ⭢
          </button>
        </div>

        <button type="submit">Cadastrar pokémon</button>
      </form>

      {mensagem && <p className="mensagem">{mensagem}</p>}
    </div>
  );
}
