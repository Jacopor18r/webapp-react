import { useNavigate } from "react-router";
import { backendApi } from "../../libs/vars";
import { toast } from "react-toastify";
import { Trash } from "lucide-react";
import { useAuth0 } from "@auth0/auth0-react";

export default function DeleteProduct({ id }) {
    const navigate = useNavigate();
    const { getAccessTokenSilently } = useAuth0();

    async function handleDelete(e) {
        e.preventDefault();

        const hasAccepted = confirm('Sei sicuro di voler eliminare questo prodotto?');

        if (!hasAccepted) {
            return;
        }

        try {
            const token = await getAccessTokenSilently();

            const response = await fetch(`${backendApi}products/${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            });

            if (!response.ok) {
                if (response.status === 404) {
                    throw new Error('Prodotto non trovato.');
                } else if (response.status === 401) {
                    throw new Error('Richiesta non autorizzata.');
                } else {
                    throw new Error('Servizio non disponibile. Riprova più tardi.');
                }
            }

            navigate('/product');
            toast.success('Prodotto eliminato correttamente.');
        } catch (e) {
            toast.error(e.message);
        }


    }

    return (
        <form onSubmit={handleDelete}>
            <button
                type="submit"
                aria-label="Elimina prodotto"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-red-200 text-black transition hover:bg-red-300"
            >
                <Trash className="h-5 w-5" />
            </button>
        </form>
    );
}