import { useNavigate } from "react-router";
import { backendApi } from "../../libs/vars";
import { toast } from "react-toastify";
import { Trash } from "lucide-react";

export default function DeleteProduct({ id }) {
    const navigate = useNavigate();

    async function handleDelete(e) {
        e.preventDefault();

        const hasAccepted = confirm('Sicuro di voler eliminare questo prodotto?');

        if (!hasAccepted) {
            return;
        }

        const response = await fetch(`${backendApi}products/${id}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            if (response.status === 404) {
                toast.error('Prodotto non trovato');
            }
        }

        navigate('/product');
        toast.success('Prodotto eliminato correttamente');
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