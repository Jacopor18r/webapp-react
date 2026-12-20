import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { backendApi } from "../libs/vars";
import { toSlug } from "../libs/slug";
import { useAuth0 } from "@auth0/auth0-react";
import Loader from "../components/ui/Loader";
import Alert from "../components/ui/Alert";
import ProductGrid from "../components/features/ProductGrid";
import { Undo2 } from "lucide-react";

export default function SubcategoryPage() {

    const { categorySlug, subcategorySlug } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated, isLoading: authLoading, getAccessTokenSilently } = useAuth0();
    const [subcategory, setSubcategory] = useState(null);
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        if (authLoading) return;

        async function fetchSubcategory() {
            setIsLoading(true);
            setError("");

            try {
                const response = await fetch(`${backendApi}subcategories`);

                if (!response.ok) {
                    throw new Error("Errore nel recupero dei dati, riprova più tardi.");
                }

                const data = await response.json();
                const foundSubcategory = data.find(
                    (subcategory) =>
                        toSlug(subcategory.name) === subcategorySlug &&
                        subcategory.parent &&
                        toSlug(subcategory.parent.name) === categorySlug
                );

                if (!foundSubcategory) {
                    navigate("/404");
                    return;
                }

                const productsResponse = await fetch(`${backendApi}products?categoryId=${foundSubcategory.id}`, {
                    headers: isAuthenticated
                        ? {
                            Authorization: `Bearer ${await getAccessTokenSilently()}`,
                        }
                        : {},
                });

                if (!productsResponse.ok) {
                    throw new Error("Errore nel recupero dei dati, riprova più tardi.");
                }

                const productsData = await productsResponse.json();

                setSubcategory(foundSubcategory);
                setProducts(productsData);
            } catch (e) {
                setError(e.message);
            } finally {
                setIsLoading(false);
            }
        }

        fetchSubcategory();
    }, [categorySlug, subcategorySlug, navigate, isAuthenticated, authLoading, getAccessTokenSilently]);

    return (
        <section className="mx-auto w-full max-w-6xl px-6 py-12">
            <button
                type="button"
                onClick={() => navigate(-1)}
                aria-label="Torna indietro"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gray-300 bg-white text-gray-700 transition hover:bg-gray-100"
            >
                <Undo2 className="h-4 w-4" />
            </button>

            {isLoading && <Loader />}
            {error !== "" && <Alert type="danger">{error}</Alert>}

            {subcategory !== null && (
                <>
                    <p className="mt-6 text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
                        {subcategory.parent?.name}
                    </p>
                    <h1 className="mt-2 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                        {subcategory.name}
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600">
                        {subcategory.description}
                    </p>

                    <ProductGrid
                        products={products}
                        categorySlug={categorySlug}
                        subcategorySlug={subcategorySlug}
                    />
                </>
            )}
        </section>
    );
}
