import { Link } from "react-router";

export default function AboutPage() {
    return (
        <section className="flex min-h-[70vh] items-center justify-center bg-white px-6 py-16">
            <div className="w-full max-w-2xl rounded-3xl border border-gray-200 bg-white px-8 py-12 text-center shadow-2xl shadow-gray-300/80 sm:px-14">
                <img
                    src="https://images.unsplash.com/photo-1772371272228-f4a8247cfe6d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                    alt="Avatar del creatore del blog"
                    className="mx-auto h-28 w-28 rounded-full object-cover ring-4 ring-gray-100"
                />

                <p className="mt-8 text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
                    Chi sono ?
                </p>

                <h1 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                    Ciao, sono Jacopo il creatore di questo blog.
                </h1>

                <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-gray-600">
                    Ho creato questo spazio per esplorare i prodotti in ambito 3D,
                    osservarli da vicino e scoprire i dettagli che li rendono speciali.
                </p>

                <Link
                    to="/product"
                    className="mt-8 inline-flex rounded-full bg-gray-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-700"
                >
                    Scopri i prodotti
                </Link>

                <p className="mt-5 text-sm text-gray-500">
                    Forme, materiali e dettagli da osservare più da vicino.
                </p>
            </div>
        </section>
    );
}