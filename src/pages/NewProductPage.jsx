import ProductForm from '../components/features/ProductForm'

export default function NewProductPage() {
    return (
        <section>
            <h1 className="mb-6 text-3xl font-bold text-gray-900">
                Crea un nuovo prodotto
            </h1>
            <ProductForm />
        </section >
    )
}