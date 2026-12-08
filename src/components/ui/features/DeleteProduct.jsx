import { useNavigate } from "react-router";
import { backendApi } from "../../../libs/vars";
import { toast } from "react-toastify";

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
            <button>Delete post</button>
        </form>
    );
}