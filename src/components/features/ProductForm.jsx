import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { backendApi } from "../../libs/vars";
import Alert from "../ui/Alert";
import { useAuth0 } from "@auth0/auth0-react";

export default function NewProductPage({ updateID }) {

    const navigate = useNavigate();
    const { isLoading, isAuthenticated } = useAuth0();

    const [fields, setFields] = useState({
        title: "",
        description: "",
        price: "",
        isPublic: false,
        categoryId: 0,
        image: null,
    });

    const [categories, setCategories] = useState([]);
    const [actualImage, setActualImage] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function fetchCategories() {
            const response = await fetch(`${backendApi}categories`);
            const data = await response.json();

            setCategories(data);
            if (updateID) {
                const response = await fetch(`${backendApi}products/${updateID}`);
                const data = await response.json();

                setFields({
                    title: data.title,
                    description: data.description,
                    price: data.price,
                    isPublic: data.isPublic,
                    categoryId: data.category.id,
                });
                setActualImage(data.image);
            } else {
                setFields(actual => ({
                    ...actual,
                    categoryId: data[0].id,
                }));
            }
        }
        fetchCategories();
    }, [updateID]);

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            navigate('/404');
        }
    }, [isLoading, isAuthenticated, navigate])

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

        const response = await fetch(callURL, {
            method,
            body: formData,
        });

        if (response.status === 400) {
            setError("I dati inseriti non sono validi.");
            return;
        }

        if (response.status === 404) {
            setError("Prodotto non trovato.");
            return;
        }

        if (!response.ok) {
            setError("Si è verificato un errore.");
            return;
        }

        const data = await response.json();
        navigate(`/product/${data.id}`);
    }



    return (
        <section className="mx-auto mt-8 w-full max-w-3xl px-4">
            <div className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Titolo */}
                    <div className="space-y-2">
                        <label htmlFor="title"
                            className="block text-sm font-medium text-gray-700"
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
                            className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                        ></input>
                    </div>

                    {/* Descrizione */}
                    <div className="space-y-2">
                        <label htmlFor="description"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Descrizione prodotto
                        </label>
                        <textarea
                            id="description"
                            type="text"
                            rows={5}
                            value={fields.description}
                            onChange={(e) =>
                                setFields((actual) => ({ ...actual, description: e.target.value, }))}
                            className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                        ></textarea>
                    </div>

                    {/* Prezzo*/}
                    <div className="space-y-2">
                        <label htmlFor="price"
                            className="block text-sm font-medium text-gray-700"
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
                            className="w-full rounded-md border border-gray-300 px-4 py-2 text-gray-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                        ></input>
                    </div>

                    {/* Pubblico-Privato */}
                    <div className="flex items-center gap-3">
                        <input
                            id="public"
                            type="checkbox"
                            checked={fields.isPublic}
                            onChange={(e) =>
                                setFields((actual) => ({ ...actual, isPublic: e.target.checked }))
                            }
                            className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-200"
                        ></input>
                        <label htmlFor="public"
                            className="text-sm font-medium text-gray-700"
                        >
                            Vuoi rendere questo prodotto <strong>pubblico</strong>?
                        </label>
                    </div>

                    {/* Categoria */}
                    <div className="space-y-2">
                        <label htmlFor="category" className="block text-sm font-medium text-gray-700"
                        >
                            Categoria prodotto
                        </label>

                        <select
                            id="category"
                            value={fields.categoryId}
                            onChange={(e) =>
                                setFields((actual) => ({
                                    ...actual,
                                    categoryId: Number(e.target.value),
                                }))
                            }
                            className="w-full rounded-md border border-gray-300 bg-white px-4 py-2 text-gray-900 shadow-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                        >
                            {/* <option value="">Seleziona una categoria</option> */}
                            {categories.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Img */}
                    <div>
                        <label htmlFor="image" className="rounded bg-blue-500 px-4 py-2 text-white">
                            Post Image
                        </label>
                        {updateID && actualImage && (
                            <img src={backendApi + actualImage} alt={fields.title} />
                        )}
                        <input
                            type="file"
                            id="image"
                            name="image"
                            accept="image/*"
                            onChange={(e) =>
                                setFields((actual) => ({
                                    ...actual,
                                    image: e.target.files[0],
                                }))
                            }
                        />
                    </div>

                    {/* Avviso Errore */}
                    {error && <Alert type="danger">{error}</Alert>}

                    {/* Tasto Creazione Prodotto */}
                    <button
                        type="submit"
                        className="rounded-md bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700"
                    >
                        {updateID ? 'Aggiorna' : 'Crea'} Prodotto
                    </button>
                </form>
            </div >
        </section >
    )
}