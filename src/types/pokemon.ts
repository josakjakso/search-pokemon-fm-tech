export interface Pokemon {
  id: string;
  number: string;
  name: string;
  image: string;
  types: string[];
  attacks: {
    fast: Attack[];
    special: Attack[];
  };
  evolutions: Evolution[] | null;
}

export interface Attack {
  name: string;
  type: string;
  damage: number;
}

interface Evolution {
  id: string;
  name: string;
  image: string;
}

export interface GetPokemonData {
  pokemon: Pokemon | null;
}

