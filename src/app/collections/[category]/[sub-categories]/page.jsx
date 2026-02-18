import { Suspense } from "react";
import ProductCardSkeleton from "../../../../../components/skeletons/ProductCardSkeleton";
import { GET_CATEGORY_PRODUCTS } from "@/constant";
import { post } from "@/utilities/ssrUtilites";
import ClientSubCategory from "./ClientSubCategory";
import Meta from "../../../../../components/Meta";

export async function generateMetadata({ params }) {

    const category = params?.category;

    // Capitalize first letter
    const formattedCategory = category
        ? `${category.charAt(0).toUpperCase() + category.slice(1)} | Shop Online | Mesmerizing Silver`
        : "Mesmerizing Silver";

    return {
        title: formattedCategory || "Mesmerizing Silver",
        description: `Explore our ${formattedCategory} collection.`,
    };
}
async function ProductLoader({ subcategoryData }) {
    const products = await post(GET_CATEGORY_PRODUCTS, subcategoryData);
    return <ClientSubCategory productsList={products?.products || []} productCount={products?.total_products || 0} />;
}
export default async function ({ params, searchParams }) {
    let subCategories = searchParams.sub_categories?.split(",")?.map((ele) => {
        return ele?.toLocaleLowerCase().split(" ")?.join("-")
    })
    const categoryData = {
        category: params.category || '',
        "sub-category": params["sub-categories"] ? [params["sub-categories"]] : [],
        page: searchParams.page || "1",  // Convert to number with default 1
        query: searchParams.query || "",
        age_range: searchParams.age_range ? searchParams.age_range.split(',') : [],
        age_name: searchParams.age_name ? searchParams.age_name.split(',') : [],
        p_style: searchParams.styles ? searchParams.styles.split(',') : [],
        for_gender: searchParams.gender ? searchParams.gender.split(',') : [],
        min_price: parseInt(searchParams.min_price) || 0,  // Convert to number with default 0
        max_price: parseInt(searchParams.max_price) || 20000  // Convert to number with default 20000
    };

    return (
        <>
            <Suspense fallback={
                <div className="container-fluid mt-4">
                    <ProductCardSkeleton count={4} />
                </div>}>
                {/* component */}
                <ProductLoader subcategoryData={categoryData} />
            </Suspense>
        </>

    );
}