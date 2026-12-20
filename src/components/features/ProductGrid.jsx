import { Link } from "react-router";
import { backendApi } from "../../libs/vars";
import noImgFile from "../../assets/defaultIMG.png";

export default function ProductGrid({ products, categorySlug, subcategorySlug }) {
    return (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
                <Link
                    key={product.id}
                    to={`/product/${categorySlug}/${subcategorySlug}/${product.id}`}
                    className="group relative overflow-hidden rounded-3xl border border-gray-200 bg-white transition hover:shadow-xl hover:shadow-gray-300/50"
                >
                    <img
                        className="h-64 w-full bg-gray-100 object-contain"
                        src={product.image ? backendApi + product.image : noImgFile}
                        alt={product.title}
                    />
                    <div className="p-5">
                        <h3 className="text-lg font-medium text-gray-900 group-hover:underline group-hover:underline-offset-4">
                            {product.title}
                        </h3>
                        <p className={`mt-1 text-sm font-semibold ${product.isAvailable ? "text-green-600" : "text-red-600"}`}>
                            {product.isAvailable ? "Disponibile" : "Non disponibile"}
                        </p>
                    </div>
                    {!product.isPublic && (
                        <span className="absolute bottom-3 right-3 rounded-full bg-red-600 px-2 py-0.5 text-xs font-semibold text-white">
                            privato
                        </span>
                    )}
                </Link>
            ))}
        </div>
    );
}
