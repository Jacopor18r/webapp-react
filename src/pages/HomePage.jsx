import { useEffect } from "react";
import { Link } from "react-router";
import { toast } from "react-toastify";
import { useAuth0 } from "@auth0/auth0-react";

export default function HomePage() {
    const { isAuthenticated, isLoading, user } = useAuth0()

    useEffect(() => {
        if (!isLoading && isAuthenticated && !sessionStorage.getItem("loginToastShown")) {
            sessionStorage.setItem("loginToastShown", "true");
            toast.success(`Ciao ${user.nickname}, hai effettuato l'accesso.`);
        }
    }, [isAuthenticated, isLoading, user]);

    return (
        <section className="bg-white px-6 py-16 sm:py-20">
            <div className="mx-auto max-w-6xl">
                <div className="max-w-3xl">
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
                        Esplora il mondo 3D
                    </p>

                    <h1 className="mt-4 text-4xl font-semibold tracking-tight text-gray-900 sm:text-6xl">
                        Oggetti, osservati da vicino.
                    </h1>

                    <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-600">
                        Scopri prodotti 3D, esplora le loro forme e soffermati sui dettagli
                        che li rendono unici.
                    </p>

                    <Link
                        to="/Shop"
                        className="mt-8 inline-flex rounded-full bg-gray-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-700"
                    >
                        Esplora i prodotti
                    </Link>
                </div>

                <div className="mt-16">
                    <div className="flex items-end justify-between">
                        <div>
                            <p className="text-sm text-gray-500">Una selezione</p>
                            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-gray-900">
                                In evidenza
                            </h2>
                        </div>

                        <Link
                            to="/Shop"
                            className="hidden text-sm font-medium text-gray-700 underline decoration-gray-300 underline-offset-4 hover:decoration-gray-900 sm:inline"
                        >
                            Vedi tutti
                        </Link>
                    </div>

                    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white">
                            <img
                                src="https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?auto=format&fit=crop&w=900&q=80"
                                alt="Lampada dal design essenziale"
                                className="h-64 w-full object-cover"
                            />
                            <div className="p-5">
                                <p className="text-sm text-gray-500">Modello 01</p>
                                <h3 className="mt-1 text-lg font-medium text-gray-900">
                                    Forme essenziali
                                </h3>
                            </div>
                        </div>

                        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white">
                            <img
                                src="https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=80"
                                alt="Oggetto decorativo dal design moderno"
                                className="h-64 w-full object-cover"
                            />
                            <div className="p-5">
                                <p className="text-sm text-gray-500">Modello 02</p>
                                <h3 className="mt-1 text-lg font-medium text-gray-900">
                                    Dettagli da scoprire
                                </h3>
                            </div>
                        </div>

                        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white sm:col-span-2 lg:col-span-1">
                            <img
                                src="https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=900&q=80"
                                alt="Oggetto di design in un ambiente moderno"
                                className="h-64 w-full object-cover"
                            />
                            <div className="p-5">
                                <p className="text-sm text-gray-500">Modello 03</p>
                                <h3 className="mt-1 text-lg font-medium text-gray-900">
                                    Design e materiali
                                </h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}