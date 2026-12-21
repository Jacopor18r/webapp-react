import { Outlet } from "react-router";
import AppHeader from "./AppHeader";
import AppFooter from "./AppFooter";
import { ToastContainer } from "react-toastify";


export default function AppLayout() {
    return (
        <div className="flex min-h-screen flex-col">
            <AppHeader />
            <main className="flex flex-grow flex-col pt-24">
                <Outlet />
            </main>
            <ToastContainer
                position="bottom-right"
                toastClassName="!rounded-2xl !border !border-gray-200 !bg-white text-sm !text-gray-900 !shadow-xl !shadow-gray-300/50"
            />
            <AppFooter />
        </div>
    )
}