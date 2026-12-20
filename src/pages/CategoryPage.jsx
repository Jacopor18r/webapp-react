import { useEffect } from "react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import { backendApi } from "../libs/vars";
import { toSlug } from "../libs/slug";
import Loader from "../components/ui/Loader";
import Alert from "../components/ui/Alert";
import SubcategoryGrid from "../components/features/SubcategoryGrid";
import { Undo2 } from "lucide-react";

export default function CategoryPage() {

    const { categorySlug } = useParams();
    const navigate = useNavigate();
    const [category, setCategory] = useState(null);
    const [subcategories, setSubcategories] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        async function fetchCategory() {
            setIsLoading(true);
            setError("");

            try {
                const categoriesResponse = await fetch(`${backendApi}categories`);

                if (!categoriesResponse.ok) {
                    throw new Error("Errore nel recupero dei dati, riprova più tardi.");
                }

                const categoriesData = await categoriesResponse.json();
                const subcategoriesResponse = await fetch(`${backendApi}subcategories`);

                if (!subcategoriesResponse.ok) {
                    throw new Error("Errore nel recupero dei dati, riprova più tardi.");
                }

                const subcategoriesData = await subcategoriesResponse.json();
                const foundCategory = categoriesData.find(
                    (category) => toSlug(category.name) === categorySlug
                );

                if (!foundCategory) {
                    navigate("/404");
                    return;
                }

                setCategory(foundCategory);
                setSubcategories(
                    subcategoriesData.filter(
                        (subcategory) => subcategory.parentId === foundCategory.id
                    )
                );
            } catch (e) {
                setError(e.message);
            } finally {
                setIsLoading(false);
            }
        }

        fetchCategory();
    }, [categorySlug, navigate]);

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

            {category !== null && (
                <>
                    <p className="mt-6 text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
                        Categoria
                    </p>
                    <h1 className="mt-2 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                        {category.name}
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600">
                        {category.description}
                    </p>

                    <SubcategoryGrid
                        subcategories={subcategories}
                        categorySlug={categorySlug}
                    />
                </>
            )}
        </section>
    );
}
