import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import PokemonCard from "@/components/PokemonCard";
import { Pokemon } from "@/types/pokemon";

const pokemonMocks: Pokemon[] = [
  {
    id: "UG9rZW1vbjowMDE=",
    number: "001",
    name: "Bulbasaur",
    image: "https://img.pokemondb.net/artwork/bulbasaur.jpg",
    types: ["Grass"],
    attacks: {
      fast: [],
      special: [],
    },
    evolutions: null,
  }, {
    id: "UG9rZW1vbjowMDQ=",
    number: "004",
    name: "Charmander",
    image: "https://img.pokemondb.net/artwork/charmander.jpg",
    types: ["Fire"],
    attacks: {
      fast: [],
      special: [],
    },
    evolutions: null,
  }, {
    id: "UG9rZW1vbjowMDc=",
    number: "007",
    name: "Squirtle",
    image: "https://img.pokemondb.net/artwork/squirtle.jpg",
    types: ["Water"],
    attacks: {
      fast: [],
      special: [],
    },
    evolutions: null,
  },
];


describe("asserts each Pokémon has the correct type", () => {
  test.each(pokemonMocks.map(p => [p.name, p.types[0], p]))(
    " %s  →  %s ",
    (_name, _type, mockData) => {
      render(<PokemonCard pokemon={mockData} />);

      expect(screen.getByText(mockData.name)).toBeInTheDocument();
      expect(screen.getByText(mockData.types[0])).toBeInTheDocument();
    }
  );

});
