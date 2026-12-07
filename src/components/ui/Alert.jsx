export default function Alert({ type = "success", children }) {
    const typeClasses =
        type === "danger"
            ? "border-red-300 bg-red-50 text-red-800"
            : "border-green-300 bg-green-50 text-green-800";

    return (
        <p className={`mx-auto w-fit max-w-full rounded border px-4 py-3 mt-30 ${typeClasses}`}>
            {children}
        </p>
    );
}