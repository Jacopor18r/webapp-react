import { Link } from "react-router";

export default function NotFound() {
    return (
        <section>
            <h1>error 404</h1>
            <Link to="/">Torna nella Home</Link>
        </section>
    )
}