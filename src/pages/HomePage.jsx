import { Link } from "react-router";

export default function HomePage() {
    return (
        <section>
            <h1>Home Page</h1>
            <p>Benvenuto nella pagina principale.</p>

            <Link to="/about">Visitami</Link >
        </section>
    )
}