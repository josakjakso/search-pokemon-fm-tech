import { client } from "@/libs/apollo-client";
import { GET_POKEMON } from "@/graphql/queries";
import { GetPokemonData } from "@/types/pokemon";
import SearchBox from "@/components/SearchBox";
import AttackSection from "@/components/AttackSection";
import EvolutionList from "@/components/EvolutionList";
import PokemonCard from "@/components/PokemonCard";

export default async function HomePage({ searchParams }: { searchParams: Promise<{ name?: string }> }) {
  const queryName = (await searchParams).name || "";
  let pokemon = null;

  if (queryName) {
    const { data } = await client.query<GetPokemonData>({
      query: GET_POKEMON,
      variables: { name: queryName },
    });
    pokemon = data?.pokemon;
  }


  return (
    <div className="p-10">

      <SearchBox />

      {queryName && !pokemon && (
        <div>
          <h2 className="text-2xl font-bold text-gray-600">Pokemon not found!</h2>
          <p className="text-gray-400">We couldn&apos;t find a Pokemon named &quot;{queryName}&quot;</p>
        </div>
      )}

      {pokemon && (
        <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">

          <PokemonCard pokemon={pokemon} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t p-8">

            <AttackSection title="Fast" attacks={pokemon.attacks.fast} />
            <AttackSection title="Special" attacks={pokemon.attacks.special} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 border-t p-8">
            <EvolutionList evolutions={pokemon.evolutions} />
          </div>
        </div>
      )}

      {!queryName && <h2 className="text-2xl font-bold text-gray-600">Please enter a Pokémon name.</h2>}
    </div>
  );
}