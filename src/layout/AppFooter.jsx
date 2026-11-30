export default function AppFooter() {
    return (
        <footer className="bg-zinc-800 py-4 text-center text-white">
            <p>
                <strong>Mio Progetto</strong> - copy {new Date().getFullYear()}
            </p>
        </footer>
    );
}