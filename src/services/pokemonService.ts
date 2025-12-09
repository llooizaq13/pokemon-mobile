import api from "./api";
import { Pokemon } from "../interfaces/Pokemon";

export async function getPokemons() {
  const res = await api.get("/pokemon");
  return res.data;
}

export async function getPokemonById(id: number) {
  const res = await api.get(`/pokemon/${id}`);
  return res.data;
}

export async function createPokemon(data: Pokemon) {
  return api.post("/pokemon", data);
}

export async function updatePokemon(id: number, data: Pokemon) {
  return api.put(`/pokemon/${id}`, data);
}

export async function deletePokemon(id: number) {
  return api.delete(`/pokemon/${id}`);
}
