import { Link } from "react-router";

export default function NotFound() {
    return (
        <section className="flex items-center justify-center bg-white px-2 py-12 text-black">
            <div className="text-center">
                <h1 className="text-9xl font-bold">404</h1>
                <p className="mt-4 text-2xl font-medium">Oops! Page not found</p>
                <p className="mb-8 mt-4">
                    The page you’re looking for doesn’t exist or has been moved.
                </p>
                <Link
                    to="/"
                    className="rounded-full bg-black px-6 py-3 font-semibold text-white transition duration-300 hover:bg-zinc-800"
                >
                    Go Home
                </Link>
            </div>
        </section>
    );
}