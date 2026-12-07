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
        <header className="fixed inset-x-0 top-4 z-50 mx-auto flex max-w-4xl items-center justify-between rounded-full border border-gray-200/80 bg-white/95 px-8 py-4 text-gray-900 shadow-[0_12px_50px_rgba(0,0,0,0.22)] backdrop-blur">
            <Link to="/" aria-label="Home" className="flex items-center gap-2">
                <span className="h-6 w-1 rounded-full bg-gray-900" />
                <p className="text-base font-black uppercase tracking-[0.18em] text-gray-900">
                    3D <span className="font-light tracking-[0.12em]">PRINT</span>
                </p>
            </Link>

            <ul className="flex gap-8">
                {navLink.map((item) => (
                    <li key={item.label}>
                        <NavLink
                            to={item.path}
                            className={({ isActive }) =>
                                `text-gray-800 hover:text-gray-500 ${isActive ? "underline underline-offset-8 decoration-gray-400" : ""
                                }`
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