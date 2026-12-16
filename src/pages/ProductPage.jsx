import { useState, useEffect } from "react";
import { Link } from "react-router";
import { backendApi } from "../libs/vars";
import Loader from "../components/ui/Loader";
import noImgFile from "../assets/defaultIMG.png";

export default function ProductPage() {
    const [products, setProducts] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        async function fetchProducts() {
            setIsLoading(true)
            await new Promise((res) => setTimeout(res, 500));
            const response = await fetch(`${backendApi}products`);
            const data = await response.json();
            setProducts(data);
            setIsLoading(false);
        }

        fetchProducts();
    }, []);

    return (
        <section>
            <h1>Product Page</h1>
            <p>Scopri i nostri prodotti.</p>

            {isLoading && <Loader />}

            <div className="mt-6 grid gap-4">
                {products.map((product) => (
                    <div key={product.id} className="rounded border border-gray-300 p-4">
                        <div>
                            <img
                                className="h-48 w-full object-cover"
                                src={product.image ? backendApi + product.image : noImgFile}
                                alt={product.title}
                            />
                            <div>
                                <h3 className="text-lg font-semibold">{product.title}</h3>
                            </div>
                            <div>
                                <Link to={`/product/${product.id}`}>APRI PRODOTTO</Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}