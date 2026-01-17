"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function SearchBox() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const nameFromUrl = searchParams.get("name") || "";

    const [inputValue, setInputValue] = useState(nameFromUrl);


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        router.push(`?name=${inputValue.toLowerCase().trim()}`);
    };

    return (
        <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-md mx-auto mb-10">
            <input
                key={nameFromUrl}
                type="text"
                defaultValue={nameFromUrl}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Enter Pokémon name..."
                className="flex-1 border-2 border-gray-300 p-3 rounded-lg text-black"
            />
            <button type="submit" className="bg-blue-400 text-white px-6 py-3 rounded-lg">
                Search
            </button>
        </form>
    );
}