import { Link } from "react-router";
import { backendApi } from "../../libs/vars";
import { toSlug } from "../../libs/slug";
import noImgFile from "../../assets/defaultIMG.png";

export default function CategoryGrid({ categories }) {
    return (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {categories.map((category, index) => (
                <Link
                    key={category.id}
                    to={`/product/${toSlug(category.name)}`}
                    className={`group overflow-hidden rounded-3xl border border-gray-200 bg-white p-4 pb-0 transition hover:shadow-xl hover:shadow-gray-300/50 lg:col-span-2 ${index === 0 ? "lg:col-start-2" : ""}`}
                >
                    <img
                        className="h-64 w-full rounded-2xl object-cover"
                        src={category.image ? backendApi + category.image : noImgFile}
                        alt={category.name}
                    />
                    <div className="p-5">
                        <h2 className="text-lg font-medium text-gray-900 group-hover:underline group-hover:underline-offset-4">
                            {category.name}
                        </h2>
                        <p className="mt-1 text-sm text-gray-600">
                            {category.description}
                        </p>
                    </div>
                </Link>
            ))}
        </div>
    );
}
