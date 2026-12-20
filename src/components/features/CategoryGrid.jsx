import { Link } from "react-router";
import { backendApi } from "../../libs/vars";
import { toSlug } from "../../libs/slug";
import noImgFile from "../../assets/defaultIMG.png";

export default function CategoryGrid({ categories }) {
    const printerNames = ["Stampanti 3d", "Stampanti a resina"];
    const topCategories = categories.filter((category) => printerNames.includes(category.name));
    const bottomCategories = categories.filter((category) => !printerNames.includes(category.name));

    const renderCategory = (category) => (
        <Link
            key={category.id}
            to={`/product/${toSlug(category.name)}`}
            className="group overflow-hidden rounded-2xl border border-gray-200 bg-white p-3 pb-0 transition hover:shadow-xl hover:shadow-gray-300/50"
        >
            <img
                className="aspect-square w-full rounded-xl object-cover"
                src={category.image ? backendApi + category.image : noImgFile}
                alt={category.name}
            />
            <div className="p-3">
                <h2 className="text-base font-medium text-gray-900 group-hover:underline group-hover:underline-offset-4">
                    {category.name}
                </h2>
                <p className="mt-1 line-clamp-2 text-sm text-gray-600">
                    {category.description}
                </p>
            </div>
        </Link>
    );

    return (
        <div className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
                {topCategories.map(renderCategory)}
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
                {bottomCategories.map(renderCategory)}
            </div>
        </div>
    );
}
