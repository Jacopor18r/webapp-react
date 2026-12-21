import { Link } from "react-router";

export default function NotFound() {
    return (
        <section className="flex min-h-[70vh] items-center justify-center bg-white px-6 py-12 text-gray-900">
            <div className="text-center">
                <h1 className="text-9xl font-semibold tracking-tight">404</h1>
                <p className="mt-4 text-2xl font-medium">Oops! Pagina non trovata</p>
                <p className="mt-4 mb-8 text-gray-600">
                    La pagina che cerchi non esiste o è stata spostata.
                </p>
                <Link
                    to="/"
                    className="inline-flex rounded-full bg-gray-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-700"
                >
                    Torna alla home
                </Link>
            </div>
        </section>
    );
}