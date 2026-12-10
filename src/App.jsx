import { useState, useEffect } from "react";

async function buscarPokemonNaApi(nome) {
  const resposta = await fetch(
    `https://pokeapi.co/api/v2/pokemon/${nome.toLowerCase().trim()}`
  );

  if (resposta.status === 404) {
    return null;
  }

  if (!resposta.ok) {
    throw new Error(`Erro HTTP: ${resposta.status}`);
  }

  return await resposta.json();
}

export default function App() {
  const [busca, setBusca] = useState("");
  const [pokemon, setPokemon] = useState(null);
  const [status, setStatus] = useState("idle");

  async function buscar(nome) {
    try {
      setStatus("loading");
      const dados = await buscarPokemonNaApi(nome);

      if (dados === null) {
        setPokemon(null);
        setStatus("notfound");
        return;
      }

      setPokemon(dados);
      setStatus("success");
    } catch (erro) {
      console.error(erro);
      setStatus("error");
    }
  }

  useEffect(() => {
    buscar("pikachu");
  }, []);

  function handleSubmit(evento) {
    evento.preventDefault();
    if (busca.trim() === "") return;
    buscar(busca);
  }

  function limpar() {
    setBusca("");
    setPokemon(null);
    setStatus("idle");
  }

  return (
    <main className="min-h-screen bg-slate-100 flex flex-col items-center p-6">
      <h1 className="text-3xl font-bold text-slate-800 mb-6">
        🔎 Buscador de Pokémon
      </h1>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-8">
        <input
          type="text"
          value={busca}
          onChange={(e) => setBusca(e.target.value)}
          placeholder="Ex: charizard"
          className="border border-slate-300 rounded-lg px-4 py-2 w-64 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Buscar
        </button>
      </form>

      {status === "loading" && (
        <div className="flex flex-col items-center gap-2">
          <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-600">Carregando...</p>
        </div>
      )}

      {status === "error" && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg text-center">
          <p className="font-semibold">Ops! Algo deu errado 😢</p>
          <p>Verifique sua internet e tente novamente.</p>
        </div>
      )}

      {status === "notfound" && (
        <div className="bg-yellow-50 border border-yellow-300 px-6 py-8 rounded-lg text-center">
          <p className="text-5xl mb-2">🕵️</p>
          <p className="font-semibold text-slate-700">
            Nenhum Pokémon encontrado!
          </p>
          <p className="text-slate-500 mb-4">
            Confira o nome e tente de novo.
          </p>
          <button
            onClick={limpar}
            className="bg-slate-700 text-white px-4 py-2 rounded-lg hover:bg-slate-800"
          >
            Limpar
          </button>
        </div>
      )}

      {status === "success" && pokemon && (
        <div className="bg-white rounded-2xl shadow-lg p-6 w-72 text-center">
          <img
            src={pokemon.sprites.other["official-artwork"].front_default}
            alt={pokemon.name}
            className="w-48 h-48 mx-auto"
          />
          <h2 className="text-2xl font-bold capitalize text-slate-800">
            {pokemon.name}
          </h2>
          <p className="text-slate-500">Nº {pokemon.id}</p>

          <div className="flex justify-center gap-2 mt-3">
            {pokemon.types.map((t) => (
              <span
                key={t.type.name}
                className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm capitalize"
              >
                {t.type.name}
              </span>
            ))}
          </div>

          <p className="mt-3 text-slate-600">
            Altura: {pokemon.height / 10} m | Peso: {pokemon.weight / 10} kg
          </p>
        </div>
      )}
    </main>
  );
}