import { useParams } from "react-router"
import ProductForm from '../components/features/ProductForm'

export default function UpdateProductPage() {

    const { id } = useParams();

    return (
        <section>
            <h1 className="mb-6 text-3xl font-bold text-gray-900">
                Modifica dettagli prodotto
            </h1>
            <ProductForm updateID={id} />
        </section>

    )
}