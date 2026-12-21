import { useAuth0 } from "@auth0/auth0-react";
import { useEffect, useRef, useState } from "react";
import { NavLink, Link } from "react-router";
import { LogOut, TextAlignJustify, UserShield } from "lucide-react";

const navLink = [
    {
        label: 'Home',
        path: '/',
        auth0: false,
    },
    {
        label: 'Chi Sono',
        path: '/about',
        auth0: false,
    },
    {
        label: 'Prodotti',
        path: '/product',
        auth0: false,
    },
    {
        label: 'Contatti',
        path: '/contact',
        auth0: false,
    },
    {
        label: 'New Product',
        path: '/new-product',
        auth0: true,
    },
];

export default function AppHeader() {
    const { isAuthenticated, logout } = useAuth0();
    const [menuOpen, setMenuOpen] = useState(false);
    const [adminOpen, setAdminOpen] = useState(false);
    const headerRef = useRef(null);

    useEffect(() => {
        function handlePointerDown(e) {
            if (headerRef.current && !headerRef.current.contains(e.target)) {
                setMenuOpen(false);
                setAdminOpen(false);
            }
        }

        document.addEventListener("pointerdown", handlePointerDown);
        return () => document.removeEventListener("pointerdown", handlePointerDown);
    }, []);

    const handleLogout = () => {
        setMenuOpen(false);
        setAdminOpen(false);
        sessionStorage.removeItem("loginToastShown");
        logout({ logoutParams: { returnTo: window.location.origin } });
    };

    return (
        <header
            ref={headerRef}
            className="fixed inset-x-4 top-4 z-50 mx-auto flex max-w-4xl items-center justify-between rounded-full border border-gray-200/80 bg-white/95 px-5 py-3 text-gray-900 shadow-[0_12px_50px_rgba(0,0,0,0.22)] backdrop-blur md:px-8 md:py-4"
        >
            <Link to="/" className="flex items-center gap-2">
                <span className="h-6 w-1 rounded-full bg-gray-900" />
                <p className="text-base font-black uppercase tracking-[0.18em]">
                    3D <span className="font-light tracking-[0.12em]">PRINT</span>
                </p>
            </Link>

            <button
                type="button"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? "Chiudi menu" : "Apri menu"}
                aria-expanded={menuOpen}
                className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-gray-100 md:hidden"
            >
                <TextAlignJustify className="h-6 w-6" aria-hidden="true" />
            </button>

            <nav
                className={`${menuOpen ? "flex" : "hidden"
                    } absolute right-1 top-full mt-3 w-fit flex-col rounded-2xl border border-gray-200/80 bg-white px-2 py-1 text-left shadow-[0_12px_50px_rgba(0,0,0,0.22)] md:left-1/2 md:right-auto md:top-1/2 md:mt-0 md:flex md:w-auto md:-translate-x-1/2 md:-translate-y-1/2 md:flex-row md:items-center md:gap-8 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
            >
                <ul className="flex flex-col gap-0.5 md:flex-row md:items-center md:gap-8">
                    {navLink
                        .filter((item) => item.path !== "/new-product")
                        .filter((item) => !item.auth0 || isAuthenticated)
                        .map((item) => (
                            <li key={item.label}>
                                <NavLink
                                    to={item.path}
                                    onClick={() => setMenuOpen(false)}
                                    className={({ isActive }) =>
                                        `block rounded-xl px-4 py-2 text-left text-gray-800 transition hover:bg-gray-100 hover:text-gray-500 md:rounded-none md:px-0 md:py-0 md:hover:bg-transparent ${isActive ? "underline underline-offset-8" : ""
                                        }`
                                    }
                                >
                                    {item.label}
                                </NavLink>
                            </li>
                        ))}

                    {isAuthenticated && (
                        <>
                            <li className="md:hidden">
                                <NavLink
                                    to="/new-product"
                                    onClick={() => setMenuOpen(false)}
                                    className="block rounded-xl px-4 py-2 text-left text-gray-800 hover:bg-gray-100"
                                >
                                    Nuovo Prodotto
                                </NavLink>
                            </li>

                            <li className="md:hidden">
                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="flex w-full items-center gap-2 rounded-xl px-4 py-2 text-left text-gray-800 hover:bg-gray-100"
                                >
                                    <LogOut className="h-4 w-4" aria-hidden="true" />
                                    Esci
                                </button>
                            </li>
                        </>
                    )}
                </ul>
            </nav>

            {isAuthenticated && (
                <div className="relative -my-2 ml-4 hidden md:block">
                    <button
                        type="button"
                        onClick={() => setAdminOpen(!adminOpen)}
                        aria-label="Apri menu admin"
                        aria-expanded={adminOpen}
                        className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-gray-100"
                    >
                        <UserShield className="h-5 w-5 text-black" aria-hidden="true" />
                    </button>

                    {adminOpen && (
                        <div className="absolute right-0 top-full mt-5 min-w-40 rounded-2xl border border-gray-200 bg-white p-2 shadow-lg">
                            <NavLink
                                to="/new-product"
                                onClick={() => setAdminOpen(false)}
                                className="block rounded-xl px-4 py-3 text-gray-800 hover:bg-gray-100"
                            >
                                Nuovo Prodotto
                            </NavLink>

                            <button
                                type="button"
                                onClick={handleLogout}
                                className="flex w-full items-center gap-2 rounded-xl px-4 py-3 text-left text-gray-800 hover:bg-gray-100"
                            >
                                <LogOut className="h-4 w-4" aria-hidden="true" />
                                Esci
                            </button>
                        </div>
                    )}
                </div>
            )}
        </header>
    );
}
