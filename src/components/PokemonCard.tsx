import { typeColors } from "@/constants/pokemon-types";
import { Pokemon } from "@/types/pokemon";
import Image from 'next/image'



export default function PokemonCard({ pokemon }: { pokemon: Pokemon }) {
    return (
        <div className="flex flex-col md:flex-row items-center gap-8 mb-10">
            <Image
                src={pokemon.image}
                alt={pokemon.name}
                className=" object-contain"
                width={256}
                height={256}
            />
            <div className="text-center md:text-left">
                <span className="text-gray-400 font-mono text-xl">#{pokemon.number}</span>
                <h2 className="text-5xl text-gray-900 font-bold">{pokemon.name}</h2>
                <div className="flex gap-2 mt-4 justify-center md:justify-start">
                    {pokemon.types.map((type) => (
                        <span
                            key={type}
                            className={`px-4 py-1 rounded-full ${typeColors[type] || 'bg-gray-400'} text-white text-sm font-medium`}
                        >
                            {type}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
}