import { useAuth0 } from "@auth0/auth0-react"
import { LogIn, UserShield } from "lucide-react"

export default function LoginPage() {
    const { loginWithRedirect } = useAuth0()

    return (
        <section className="flex min-h-[70vh] items-center justify-center px-6 py-12">
            <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white px-8 py-12 text-center shadow-2xl shadow-gray-300/80">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-gray-200 bg-gray-50">
                    <UserShield className="h-9 w-9 text-black" aria-hidden="true" />
                </div>

                <p className="mt-6 text-sm font-medium uppercase tracking-[0.2em] text-gray-500">
                    Area riservata
                </p>
                <h1 className="mt-2 text-3xl font-semibold tracking-tight text-gray-900">
                    Accesso Admin
                </h1>
                <p className="mt-3 text-sm leading-6 text-gray-600">
                    Accedi per gestire i prodotti del catalogo.
                </p>

                <button
                    onClick={loginWithRedirect}
                    className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-medium text-white transition hover:bg-gray-700"
                >
                    <LogIn className="h-4 w-4" aria-hidden="true" />
                    Accedi
                </button>
            </div>
        </section>
    )
}