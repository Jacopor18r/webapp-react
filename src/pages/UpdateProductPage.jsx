import { useParams } from "react-router"
import ProductForm from '../components/features/ProductForm'

export default function UpdateProductPage() {

    const { id } = useParams();

    return (
        <section className="mx-auto mt-8 w-full max-w-3xl px-4">
            <div className="mb-8 text-center">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
                    Gestione prodotti
                </p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                    Modifica dettagli prodotto
                </h1>
            </div>
            <ProductForm updateID={id} />
        </section>

    )
}