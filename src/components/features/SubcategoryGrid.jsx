import { Link } from "react-router";
import { backendApi } from "../../libs/vars";
import { toSlug } from "../../libs/slug";
import noImgFile from "../../assets/defaultIMG.png";

export default function SubcategoryGrid({ subcategories, categorySlug }) {
    return (
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {subcategories.map((subcategory) => (
                <Link
                    key={subcategory.id}
                    to={`/product/${categorySlug}/${toSlug(subcategory.name)}`}
                    className="group overflow-hidden rounded-3xl border border-gray-200 bg-white p-4 pb-0 transition hover:shadow-xl hover:shadow-gray-300/50"
                >
                    <img
                        className="h-64 w-full rounded-2xl object-cover"
                        src={subcategory.image ? backendApi + subcategory.image : noImgFile}
                        alt={subcategory.name}
                    />
                    <div className="p-5">
                        <h2 className="text-lg font-medium text-gray-900 group-hover:underline group-hover:underline-offset-4">
                            {subcategory.name}
                        </h2>
                        <p className="mt-1 text-sm text-gray-600">
                            {subcategory.description}
                        </p>
                    </div>
                </Link>
            ))}
        </div>
    );
}
