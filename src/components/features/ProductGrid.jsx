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
                    className="group overflow-hidden rounded-3xl border border-gray-200 bg-white transition hover:shadow-xl hover:shadow-gray-300/50"
                >
                    <img
                        className="h-64 w-full object-cover"
                        src={product.image ? backendApi + product.image : noImgFile}
                        alt={product.title}
                    />
                    <div className="p-5">
                        <h3 className="text-lg font-medium text-gray-900 group-hover:underline group-hover:underline-offset-4">
                            {product.title}
                        </h3>
                        {!product.isPublic && (
                            <span>
                                privato
                            </span>
                        )}
                        <p className={`mt-1 text-sm font-semibold ${product.isAvailable ? "text-green-600" : "text-red-600"}`}>
                            {product.isAvailable ? "Disponibile" : "Non disponibile"}
                        </p>
                    </div>
                </Link>
            ))}
        </div>
    );
}
