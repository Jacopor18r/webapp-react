import { Outlet } from "react-router";
import AppHeader from "./AppHeader";
import AppFooter from "./AppFooter";

export default function AppLayout() {
    return (
        <div className="flex min-h-screen flex-col">
            <AppHeader />
            <main className="flex-grow pt-24">
                <Outlet />
            </main>
            <AppFooter />
        </div>
    )
}