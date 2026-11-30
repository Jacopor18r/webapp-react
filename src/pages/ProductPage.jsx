import { useState, useEffect } from "react";

export default function ProductPage() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        async function fetchProducts() {
            const response = await fetch('http://localhost:3000/products');
            const data = await response.json();
            console.log(data);

        }

        fetchProducts();
    }, []);

    return (
        <section>
            <h1>Product Page</h1>
            <p>Scopri i nostri prodotti.</p>
        </section>
    )
}