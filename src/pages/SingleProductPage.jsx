import { useEffect } from "react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { backendApi } from "../libs/vars";
import Loader from "../components/ui/Loader";
import Alert from "../components/ui/Alert";
import DeleteProduct from "../components/features/DeleteProduct";
import { useAuth0 } from "@auth0/auth0-react";
import { SquarePen, Undo2 } from "lucide-react";
import defaultImg from "../assets/defaultIMG.png";

export default function SingleProductPage() {

    const { productId } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated, isLoading: authLoading, getAccessTokenSilently } = useAuth0()
    const [product, setProduct] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (authLoading) return;

        async function fetchProduct() {
            setIsLoading(true);

            try {
                const response = await fetch(`${backendApi}products/${productId}`, {
                    headers: isAuthenticated
                        ? {
                            Authorization: `Bearer ${await getAccessTokenSilently()}`,
                        }
                        : {},
                });

                if (!response.ok) {
                    if (response.status === 404 || response.status === 400) {
                        navigate("/404");
                        return;
                    } else {
                        throw new Error("Errore nel recupero dei dati, riprova più tardi.");
                    }
                }

                const data = await response.json();
                setProduct(data);
            } catch (e) {
                setError(e.message);
            } finally {
                setIsLoading(false);
            }
        }

        fetchProduct();
    }, [productId, navigate, isAuthenticated, authLoading, getAccessTokenSilently])

    return (
        <section className="px-4 sm:px-6">
            <div className="mx-auto mt-8 flex max-w-5xl justify-start">
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    aria-label="Torna indietro"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-700 transition hover:bg-gray-100"
                >
                    <Undo2 className="h-4 w-4" />
                </button>
            </div>
            {isLoading && <Loader />}
            {error !== "" && <Alert type="danger">{error}</Alert>}
            {product !== null && (
                <div className="mx-auto mb-10 mt-8 max-w-5xl rounded-3xl border border-gray-200 bg-white p-6 shadow-2xl shadow-gray-300/80 sm:p-8">
                    <div className="grid items-start gap-8 md:grid-cols-2">
                        <div className="aspect-square w-full overflow-hidden rounded-2xl border border-gray-200 bg-white">
                            <img
                                className="h-full w-full object-contain"
                                src={product.image ? backendApi + product.image : defaultImg}
                                alt={product.title}
                            />
                        </div>

                        <div>
                            <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                                {product.title}
                            </h1>
                            <p className="mt-3 text-[22px] font-semibold text-gray-900">
                                Prezzo: €{product.price}
                            </p>

                            <div className="mt-6 flex flex-wrap items-center gap-2">
                                {product.category?.parent && (
                                    <span className="inline-flex rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gray-600">
                                        {product.category.parent.name}
                                    </span>
                                )}
                                <span className="inline-flex rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gray-600">
                                    {product.category?.name}
                                </span>
                                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider ${product.isAvailable ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                                    {product.isAvailable ? "Disponibile" : "Non disponibile"}
                                </span>
                            </div>

                            <p className="mt-4 text-base leading-7 text-gray-600">
                                {product.description}
                            </p>

                            <p className="mt-6 text-sm text-gray-500">
                                Creato il {new Date(product.createdAt).toLocaleDateString("it-IT")}
                            </p>

                            {isAuthenticated && (
                                <div className="mt-4 flex items-center gap-2">
                                    <Link
                                        to={`/update-product/${productId}`}
                                        aria-label="Modifica prodotto"
                                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-sky-200 text-black transition hover:bg-sky-300"
                                    >
                                        <SquarePen className="h-5 w-5" />
                                    </Link>
                                    <DeleteProduct id={productId} />
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}