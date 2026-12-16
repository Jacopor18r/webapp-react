export default function AppFooter() {
    return (
        <footer className="mx-auto mb-6 w-fit rounded-full border border-gray-200 bg-gray-100 px-8 py-3 text-center text-gray-700 shadow-md">
            <p className="text-base">
                <strong>Mio Progetto</strong> - copy {new Date().getFullYear()}
            </p>
        </footer>
    );
}