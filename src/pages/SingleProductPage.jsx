import { useEffect } from "react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { backendApi } from "../libs/vars";
import Loader from "../components/ui/Loader";
import Alert from "../components/ui/Alert";
import DeleteProduct from "../components/features/DeleteProduct";
import { useAuth0 } from "@auth0/auth0-react";

export default function SingleProductPage() {

    const { id } = useParams();
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth0()
    const [product, setProduct] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        async function fetchProduct() {


            try {
                // setIsLoading(true);
                // await new Promise((res) => setTimeout(res, 2000));

                const response = await fetch(`${backendApi}products/${id}`);

                if (!response.ok) {
                    if (response.status === 404 || response.status === 400) {
                        navigate("/404");
                        return;
                    } else {
                        throw new Error("Errore nel recupero dei dati, riprova più tardi");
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
    }, [id, navigate])

    return (
        <section>
            {isLoading && <Loader />}
            {error !== "" && <Alert type="danger">{error}</Alert>}
            {product !== null && (
                <div className="mx-auto mt-8 max-w-3xl rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
                    <h1 className="mb-4 text-3xl font-bold text-gray-900">
                        {product.title}
                    </h1>
                    <div className="mb-6 flex flex-wrap gap-3 text-sm text-gray-600">
                        <span className="rounded-full bg-gray-100 px-3 py-1">
                            {product.category.name}
                        </span>
                        <span className="rounded-full bg-gray-100 px-3 py-1">
                            {new Date(product.createdAt).toLocaleDateString("it-IT")}
                        </span>
                    </div>

                    <p className="leading-relaxed text-gray-700">{product.description}</p>

                    <p className="mb-4 text-xl font-semibold text-gray-800">
                        Prezzo: €{product.price}
                    </p>
                    {isAuthenticated && (
                        <>
                            <Link
                                to={`/update-product/${id}`}>EDIT
                            </Link>
                            <DeleteProduct id={id} />
                        </>
                    )}

                    {product.image && (
                        <img
                            className="mb-4"
                            src={backendApi + product.image}
                            alt={product.title}
                        />
                    )}
                </div>
            )}
        </section>
    )
}