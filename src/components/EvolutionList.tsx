import Link from "next/link";
import { Pokemon } from "@/types/pokemon";
import Image from 'next/image'


export default function EvolutionList({ evolutions }: { evolutions: Pokemon['evolutions']; }) {
    if (!evolutions || evolutions.length === 0) return null;

    return (
        <div className="mt-10">
            <h3 className="text-xl font-bold mb-6 text-gray-700">Evolutions</h3>

            <div className="flex flex-row flex-wrap items-center gap-4">
                {evolutions.map((evolution) => (
                    <div key={evolution.id} className="flex items-center">

                        <Link
                            href={`/?name=${evolution.name.toLowerCase()}`}
                            className="flex flex-col items-center p-4 border border-gray-100 rounded-2xl "
                        >
                            <Image
                                src={evolution.image}
                                alt={evolution.name}
                                className="object-contain"
                                width={96}
                                height={96}
                            />

                            <span className="mt-2 font-bold text-gray-800">{evolution.name}</span>
                        </Link>



                    </div>
                ))}
            </div>
        </div>
    );
}