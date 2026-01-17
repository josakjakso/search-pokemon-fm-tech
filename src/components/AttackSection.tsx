import { typeColors } from "@/constants/pokemon-types";
import { Attack } from "@/types/pokemon";


export default function AttackSection({ title, attacks }: { title: string, attacks: Attack[] }) {


    return (
        <div>
            <h3 className="text-lg font-bold mb-3 text-gray-700">{title}</h3>
            {attacks.map((attacks, index) => (
                <div key={index} className="flex justify-between items-center p-3 mr-10 mt-2 bg-gray-50 rounded-lg border border-gray-300">
                    <div>
                        <p className="px-2 py-1 rounded-full font-bold   ">{attacks.name}</p>
                        <span className={`px-2 py-1 rounded-full ${typeColors[attacks.type]} text-white text-sm `}>
                            {attacks.type}
                        </span>
                    </div>
                    <span className="font-bold">
                        {attacks.damage} DMG
                    </span>

                </div>
            ))
            }
        </div >
    );
}