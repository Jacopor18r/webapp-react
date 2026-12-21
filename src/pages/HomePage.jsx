import { useEffect } from "react";
import { Link } from "react-router";
import { toast } from "react-toastify";
import { useAuth0 } from "@auth0/auth0-react";
import { backendApi } from "../libs/vars";

const featured = [
    {
        image: "imgcategory/stampanti-3d-intermedie.jpg",
        label: "Stampanti 3D",
        title: "Stampanti 3D medie",
        to: "/product/stampanti-3d/stampanti-3d-intermedie",
    },
    {
        image: "imgcategory/stampanti-a-resina-entry-level.jpg",
        label: "Stampanti a resina",
        title: "Stampanti a resina piccole",
        to: "/product/stampanti-a-resina/stampanti-a-resina-entry-level",
    },
    {
        image: "imgcategory/filamenti.jpg",
        label: "Materiali",
        title: "Filamenti",
        to: "/product/filamenti",
    },
];

export default function HomePage() {
    const { isAuthenticated, isLoading, user } = useAuth0()

    useEffect(() => {
        if (!isLoading && isAuthenticated && !sessionStorage.getItem("loginToastShown")) {
            sessionStorage.setItem("loginToastShown", "true");
            toast.success(`Ciao ${user.nickname}, hai effettuato l'accesso.`);
        }
    }, [isAuthenticated, isLoading, user]);

    return (
        <section className="mx-auto flex min-h-[calc(100vh-10.5rem)] w-full max-w-6xl flex-col justify-center px-6 py-12">
            <div className="w-full">
                <div className="max-w-3xl">
                    <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
                        Esplora il mondo 3D
                    </p>

                    <h1 className="mt-2 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                        Oggetti, osservati da vicino.
                    </h1>

                    <p className="mt-2 max-w-2xl text-base leading-7 text-gray-600">
                        Scopri prodotti 3D, esplora le loro forme e soffermati sui dettagli
                        che li rendono unici.
                    </p>

                    <Link
                        to="/product"
                        className="mt-4 inline-flex rounded-full bg-gray-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-700"
                    >
                        Esplora i prodotti
                    </Link>
                </div>

                <div className="mt-6">
                    <div>
                        <p className="text-sm text-gray-500">Una selezione</p>
                        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-gray-900">
                            In evidenza
                        </h2>
                    </div>

                    <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {featured.map((item) => (
                            <Link
                                key={item.title}
                                to={item.to}
                                className="group overflow-hidden rounded-3xl border border-gray-200 bg-white transition hover:shadow-xl hover:shadow-gray-300/50"
                            >
                                <img
                                    src={backendApi + item.image}
                                    alt={item.title}
                                    className="h-56 w-full bg-white object-contain sm:h-64"
                                />
                                <div className="p-5">
                                    <p className="text-sm text-gray-500">{item.label}</p>
                                    <h3 className="mt-1 text-lg font-medium text-gray-900 group-hover:underline group-hover:underline-offset-4">
                                        {item.title}
                                    </h3>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
