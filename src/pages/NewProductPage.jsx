import ProductForm from '../components/features/ProductForm'

export default function NewProductPage() {
    return (
        <section className="mx-auto mt-8 w-full max-w-3xl px-4">
            <div className="mb-8 text-center">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
                    Gestione prodotti
                </p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                    Crea un nuovo prodotto
                </h1>
            </div>
            <ProductForm />
        </section >
    )
}