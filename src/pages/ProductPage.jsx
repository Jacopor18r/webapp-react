import { useState, useEffect } from "react";
import { Link } from "react-router";
import { backendApi } from "../libs/vars";
import Loader from "../components/ui/Loader";
import noImgFile from "../assets/defaultIMG.png";
import { useAuth0 } from "@auth0/auth0-react";

export default function ProductPage() {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const { isAuthenticated, getAccessTokenSilently } = useAuth0();

    useEffect(() => {
        async function fetchProducts() {
            setIsLoading(true)
            await new Promise((res) => setTimeout(res, 500));
            const response = await fetch(`${backendApi}products`, {
                headers: isAuthenticated
                    ? {
                        Authorization: `Bearer ${await getAccessTokenSilently()}`,
                    }
                    : {},
            });
            const data = await response.json();
            setProducts(data);
            setIsLoading(false);
        }

        fetchProducts();
    }, [getAccessTokenSilently, isAuthenticated]);

    return (
        <section className="mx-auto w-full max-w-6xl px-6 py-12">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
                Catalogo
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                I nostri prodotti
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600">
                Scopri i nostri prodotti.
            </p>

            {isLoading && <Loader />}

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product) => (
                    <Link
                        key={product.id}
                        to={`/product/${product.id}`}
                        className="group overflow-hidden rounded-3xl border border-gray-200 bg-white transition hover:shadow-xl hover:shadow-gray-300/50"
                    >
                        <img
                            className="h-64 w-full object-cover"
                            src={product.image ? backendApi + product.image : noImgFile}
                            alt={product.title}
                        />
                        <div className="p-5">
                            <h3 className="text-lg font-medium text-gray-900 group-hover:underline group-hover:underline-offset-4">
                                {product.title}
                            </h3>
                            {!product.isPublic && (
                                < span >
                                    privato
                                </span>
                            )}
                            <p className={`mt-1 text-sm font-semibold ${product.isAvailable ? "text-green-600" : "text-red-600"}`}>
                                {product.isAvailable ? "Disponibile" : "Non disponibile"}
                            </p>
                        </div>
                    </Link>
                ))}
            </div>
        </section >
    )
}