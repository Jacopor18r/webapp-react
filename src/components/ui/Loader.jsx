export default function Loader() {
    return (
        <div className="flex w-full items-center justify-center gap-3 py-8" role="status">
            <span className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-black" />
            <span className="text-lg text-gray-600">Caricamento...</span>
        </div>
    )
}