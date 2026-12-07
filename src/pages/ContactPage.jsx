export default function ContactPage() {
    return (
        <section className="flex min-h-[70vh] items-center justify-center bg-white px-6 py-12">
            <div className="w-full max-w-2xl rounded-3xl border border-gray-200 bg-white px-8 py-12 text-center shadow-2xl shadow-gray-300/80 sm:px-14">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
                    Contatti
                </p>

                <h1 className="mt-3 text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
                    Hai una domanda?
                </h1>

                <p className="mx-auto mt-6 max-w-lg text-base leading-7 text-gray-600">
                    Per informazioni sui prodotti 3D, puoi contattarmi
                    attraverso uno dei recapiti qui sotto.
                </p>

                <div className="mt-8 space-y-3 text-left">
                    <div className="rounded-2xl border border-gray-200 px-6 py-4">
                        <p className="text-sm text-gray-500">Telefono</p>
                        <a href="tel:+391234567890"
                            className="mt-1 inline-block font-medium text-gray-900 hover:underline"
                        >
                            +39 12 3456 7890
                        </a>
                    </div>

                    <div className="rounded-2xl border border-gray-200 px-6 py-4">
                        <p className="text-sm text-gray-500">Fax</p>
                        <p className="mt-1 font-medium text-gray-900">+39 09 8765 1235</p>
                    </div>

                    <div className="rounded-2xl border border-gray-200 px-6 py-4">
                        <p className="text-sm text-gray-500">Email</p>
                        <a href="mailto:3d.print@email.ita"
                            className="mt-1 inline-block font-medium text-gray-900 hover:underline"
                        >
                            3d.print@email.ita
                        </a>
                    </div>

                    <div className="rounded-2xl border border-gray-200 px-6 py-4">
                        <p className="text-sm text-gray-500">Posizione</p>
                        <p className="mt-1 font-medium text-gray-900">
                            Vicenza, Veneto, Italia
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}