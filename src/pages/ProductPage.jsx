import { useState, useEffect } from "react";
import { backendApi } from "../libs/vars";
import Loader from "../components/ui/Loader";
import CategoryGrid from "../components/features/CategoryGrid";

const categoryOrder = {
    "Stampanti 3d": 1,
    "Stampanti a resina": 2,
    "Filamenti": 3,
    "Liquidi resina": 4,
    "Accessori": 5,
};

export default function ProductPage() {
    const [categories, setCategories] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        async function fetchCategories() {
            setIsLoading(true);
            await new Promise((res) => setTimeout(res, 500));
            const response = await fetch(`${backendApi}categories`);
            const data = await response.json();
            setCategories(
                data.sort(
                    (a, b) => (categoryOrder[a.name] || 99) - (categoryOrder[b.name] || 99)
                )
            );
            setIsLoading(false);
        }

        fetchCategories();
    }, []);

    return (
        <section className="mx-auto w-full max-w-6xl px-6 py-12">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
                Catalogo
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                Le nostre categorie
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-gray-600">
                Scegli una categoria per esplorare i nostri prodotti.
            </p>

            {isLoading && <Loader />}

            <CategoryGrid categories={categories} />
        </section>
    );
}
