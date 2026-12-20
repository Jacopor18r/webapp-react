import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { backendApi } from "../../libs/vars";
import Alert from "../ui/Alert";
import { useAuth0 } from "@auth0/auth0-react";
import defaultImg from "../../assets/defaultIMG.png";
import { toSlug } from "../../libs/slug";

export default function NewProductPage({ updateID }) {

    const navigate = useNavigate();
    const { isLoading, isAuthenticated, getAccessTokenSilently } = useAuth0();

    const [fields, setFields] = useState({
        title: "",
        description: "",
        price: "",
        isPublic: false,
        isAvailable: true,
        categoryId: 0,
        image: null,
    });

    const [categories, setCategories] = useState([]);
    const [subcategories, setSubcategories] = useState([]);
    const [parentCategoryId, setParentCategoryId] = useState(0);
    const [actualImage, setActualImage] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (isLoading || !isAuthenticated) return;

        async function fetchCategories() {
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

                setCategories(categoriesData);
                setSubcategories(subcategoriesData);
                if (updateID) {
                    const response = await fetch(`${backendApi}products/${updateID}`, {
                        headers: {
                            Authorization: `Bearer ${await getAccessTokenSilently()}`,
                        },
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

                    setFields({
                        title: data.title,
                        description: data.description,
                        price: data.price,
                        isPublic: data.isPublic,
                        isAvailable: data.isAvailable,
                        categoryId: data.category.id,
                    });
                    setParentCategoryId(data.category.parentId || data.category.id);
                    setActualImage(data.image);
                } else {
                    const firstCategory = categoriesData[0];
                    const firstSubcategory = subcategoriesData.find(
                        (subcategory) => subcategory.parentId === firstCategory?.id
                    );

                    setParentCategoryId(firstCategory?.id || 0);
                    setFields(actual => ({
                        ...actual,
                        categoryId: firstSubcategory?.id || firstCategory?.id || 0,
                    }));
                }
            } catch (e) {
                setError(e.message);
            }
        }
        fetchCategories();
    }, [updateID, isLoading, isAuthenticated, getAccessTokenSilently, navigate]);

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            navigate('/404');
        }
    }, [isLoading, isAuthenticated, navigate])

    function handleCategoryChange(e) {
        const categoryId = Number(e.target.value);
        const firstSubcategory = subcategories.find(
            (subcategory) => subcategory.parentId === categoryId
        );

        setParentCategoryId(categoryId);
        setFields((actual) => ({
            ...actual,
            categoryId: firstSubcategory?.id || categoryId,
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        const callURL = updateID
            ? `${backendApi}products/${updateID}`
            : `${backendApi}products`;

        const method = updateID ? 'PATCH' : 'POST';

        const formData = new FormData();

        for (const key in fields) {
            if (fields[key] !== null) {
                formData.append(key, fields[key]);
            }
        }

        const token = await getAccessTokenSilently();

        const response = await fetch(callURL, {
            method,
            body: formData,
            headers: {
                Authorization: `Bearer ${token}`,
            }
        });

        try {
            if (response.status === 400) {
                throw new Error("I dati inseriti non sono validi.");
            }

            if (response.status === 404) {
                throw new Error("Prodotto non trovato.");
            }

            if (!response.ok) {
                throw new Error("Si è verificato un errore durante il salvataggio. Riprova più tardi.");
            }

            const data = await response.json();
            const subcategory = subcategories.find((subcategory) => subcategory.id === data.categoryId);
            const category = categories.find((category) => category.id === subcategory?.parentId);

            if (subcategory && category) {
                navigate(`/product/${toSlug(category.name)}/${toSlug(subcategory.name)}/${data.id}`);
            } else {
                navigate('/product');
            }
        } catch (e) {
            setError(e.message);
        }
    }



    return (
        <section className="mx-auto mb-10 w-full max-w-3xl px-4">
            <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-2xl shadow-gray-300/80 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Titolo */}
                    <div className="space-y-2">
                        <label htmlFor="title"
                            className="block text-xs font-semibold uppercase tracking-wider text-gray-500"
                        >
                            Titolo prodotto
                        </label>
                        <input
                            id="title"
                            type="text"
                            value={fields.title}
                            onChange={(e) =>
                                setFields((actual) => ({ ...actual, title: e.target.value }))
                            }
                            className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 shadow-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-200"
                        ></input>
                    </div>

                    {/* Descrizione */}
                    <div className="space-y-2">
                        <label htmlFor="description"
                            className="block text-xs font-semibold uppercase tracking-wider text-gray-500"
                        >
                            Descrizione prodotto
                        </label>
                        <textarea
                            id="description"
                            type="text"
                            rows={4}
                            value={fields.description}
                            onChange={(e) =>
                                setFields((actual) => ({ ...actual, description: e.target.value, }))}
                            className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 shadow-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-200"
                        ></textarea>
                    </div>

                    {/* Prezzo */}
                    <div className="space-y-2">
                        <label htmlFor="price"
                            className="block text-xs font-semibold uppercase tracking-wider text-gray-500"
                        >
                            Prezzo
                        </label>
                        <input
                            id="price"
                            type="number"
                            value={fields.price}
                            onChange={(e) =>
                                setFields((actual) => ({ ...actual, price: e.target.value }))
                            }
                            className="w-full rounded-xl border border-gray-300 px-4 py-2.5 text-gray-900 shadow-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-200"
                        ></input>
                    </div>

                    {/* Pubblico-Privato */}
                    <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                            Vuoi rendere questo prodotto{" "}
                            <strong className="font-bold text-gray-700">
                                {fields.isPublic ? "privato" : "pubblico"}
                            </strong>
                            ?
                        </span>
                        <input
                            id="public"
                            type="checkbox"
                            checked={fields.isPublic}
                            onChange={(e) =>
                                setFields((actual) => ({ ...actual, isPublic: e.target.checked }))
                            }
                            className="peer sr-only"
                        ></input>
                        <label
                            htmlFor="public"
                            className={`relative inline-flex h-7 w-12 cursor-pointer items-center rounded-full p-0.5 shadow-sm transition peer-focus-visible:ring-2 peer-focus-visible:ring-gray-400 peer-focus-visible:ring-offset-2 ${fields.isPublic ? "bg-green-600" : "bg-red-600"
                                }`}
                        >
                            <span
                                className={`absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-white shadow transition-all ${fields.isPublic ? "right-0.5" : "left-0.5"
                                    }`}
                            />
                            <span className="sr-only">
                                {fields.isPublic ? "Prodotto pubblico" : "Prodotto privato"}
                            </span>
                        </label>
                    </div>

                    {/* Disponibile-Non disponibile */}
                    <div className="flex items-center gap-3">
                        <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                            Vuoi rendere questo prodotto{" "}
                            <strong className="font-bold text-gray-700">
                                {fields.isAvailable ? "non disponibile" : "disponibile"}
                            </strong>
                            ?
                        </span>
                        <input
                            id="available"
                            type="checkbox"
                            checked={fields.isAvailable}
                            onChange={(e) =>
                                setFields((actual) => ({ ...actual, isAvailable: e.target.checked }))
                            }
                            className="peer sr-only"
                        ></input>
                        <label
                            htmlFor="available"
                            className={`relative inline-flex h-7 w-12 cursor-pointer items-center rounded-full p-0.5 shadow-sm transition peer-focus-visible:ring-2 peer-focus-visible:ring-gray-400 peer-focus-visible:ring-offset-2 ${fields.isAvailable ? "bg-green-600" : "bg-red-600"
                                }`}
                        >
                            <span
                                className={`absolute top-1/2 h-5 w-5 -translate-y-1/2 rounded-full bg-white shadow transition-all ${fields.isAvailable ? "right-0.5" : "left-0.5"
                                    }`}
                            />
                            <span className="sr-only">
                                {fields.isAvailable ? "Prodotto disponibile" : "Prodotto non disponibile"}
                            </span>
                        </label>
                    </div>

                    {/* Categoria */}
                    <div className="space-y-2">
                        <label htmlFor="category" className="block text-xs font-semibold uppercase tracking-wider text-gray-500"
                        >
                            Categoria prodotto
                        </label>

                        <select
                            id="category"
                            value={parentCategoryId}
                            onChange={handleCategoryChange}
                            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-gray-900 shadow-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-200"
                        >
                            {/* <option value="">Seleziona una categoria</option> */}
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Sottocategoria */}
                    <div className="space-y-2">
                        <label htmlFor="subcategory" className="block text-xs font-semibold uppercase tracking-wider text-gray-500"
                        >
                            Sottocategoria prodotto
                        </label>

                        <select
                            id="subcategory"
                            value={fields.categoryId}
                            onChange={(e) =>
                                setFields((actual) => ({
                                    ...actual,
                                    categoryId: Number(e.target.value),
                                }))
                            }
                            className="w-full rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-gray-900 shadow-sm outline-none transition focus:border-gray-900 focus:ring-2 focus:ring-gray-200"
                        >
                            {subcategories
                                .filter((subcategory) => subcategory.parentId === parentCategoryId)
                                .map((subcategory) => (
                                    <option key={subcategory.id} value={subcategory.id}>
                                        {subcategory.name}
                                    </option>
                                ))}
                        </select>
                    </div>

                    {/* Img */}
                    <div className="flex items-center gap-4 rounded-2xl border border-dashed border-gray-300 p-4">
                        <img
                            src={updateID && actualImage ? backendApi + actualImage : defaultImg}
                            alt={fields.title}
                            className="h-24 w-24 shrink-0 rounded-2xl border border-gray-200 object-cover"
                        />
                        <label
                            htmlFor="image"
                            className="inline-flex cursor-pointer items-center rounded-full bg-gray-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-700"
                        >
                            Scegli immagine
                        </label>
                        <input
                            type="file"
                            id="image"
                            name="image"
                            accept="image/*"
                            className="sr-only"
                            onChange={(e) =>
                                setFields((actual) => ({
                                    ...actual,
                                    image: e.target.files[0],
                                }))
                            }
                        />
                    </div>

                    {/* Avviso Errore */}
                    <div className="min-h-14 [&>p]:mt-0">
                        {error && <Alert type="danger">{error}</Alert>}
                    </div>

                    {/* Tasto Creazione Prodotto */}
                    <button
                        type="submit"
                        className="mx-auto block rounded-full bg-gray-700 px-6 py-2.5 font-medium text-white transition hover:bg-gray-600"
                    >
                        {updateID ? 'Aggiorna' : 'Crea'} Prodotto
                    </button>
                </form>
            </div >
        </section >
    )
}