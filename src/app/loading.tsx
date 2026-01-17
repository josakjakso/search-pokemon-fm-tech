export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
            <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-400 rounded-full animate-spin"></div>

            <h2 className="text-xl font-semibold text-gray-600 animate-pulse">
                Catching Pokémon...
            </h2>


        </div>
    );
}