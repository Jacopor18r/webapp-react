import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router";

const navLink = [
    {
        label: 'Home',
        path: '/'
    },
    {
        label: 'About',
        path: '/about'
    },
    {
        label: 'Product',
        path: '/product'
    },
    {
        label: 'Contact',
        path: '/contact'
    },
    {
        label: 'New Product',
        path: '/new-product'
    },
];

export default function AppHeader() {
    const [atTop, setAtTop] = useState(true);

    useEffect(() => {
        function handleScroll() {
            setAtTop(window.scrollY <= 50);
        }

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header

            className={`fixed inset-x-0 top-4 z-50 mx-auto flex max-w-4xl items-center justify-between rounded-full border px-8 py-4 transition-colors duration-1500 ${atTop
                ? "bg-white/90 text-black"
                : "bg-black/90 text-white backdrop-blur"
                }`}
        >
            <Link
                to="/"
                className={`font-bold uppercase tracking-tighter ${atTop ? "text-black" : "text-white"
                    }`}
            >
                ICON LINK
            </Link>

            <ul className="flex gap-8">
                {navLink.map((item) => (
                    <li key={item.label}>
                        <NavLink
                            to={item.path}
                            className={({ isActive }) =>
                                `transition-colors duration-500 hover:text-gray-400 ${atTop ? "text-black" : "text-white"
                                } ${isActive ? "underline underline-offset-8" : ""}`
                            }
                        >
                            {item.label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </header>
    );
}