// app/collection/[category]/page.js
import { post } from "@/utilities/ssrUtilites";
import ProductCardSkeleton from "../../../../components/skeletons/ProductCardSkeleton";
import ClientCategoryPage from "./ClientCategoryPage";
import { Suspense } from 'react';
import { GET_CATEGORY_PRODUCTS } from "@/constant";

export async function generateMetadata({ params }) {
    // Example: params = { category: "silver-necklace", sub_categories: "chain" }
    console.log(params?.sub_categories, "params");

    // ✅ Extract category
    const category = params?.category;

    // ✅ Format category — replace hyphens and capitalize each word
    const formattedCategory = category
        ? category
            .split("-") // split by hyphens
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1)) // capitalize each word
            .join(" ") // join back with spaces
        : "Mesmerizing Silver"; // fallback title

    return {
        title: formattedCategory || "Mesmerizing Silver",
        description: `Explore our premium ${formattedCategory || "Silver"} collection.`,
    };
}


async function ProductLoader({ categoryData }) {
    const products = await post(GET_CATEGORY_PRODUCTS, categoryData);
    return <ClientCategoryPage productsList={products?.products || []} productCount={products?.total_products || 0} />;
}

export default function Page({ params, searchParams }) {
    let subCategories = searchParams.sub_categories?.split(",")?.map((ele) => {
        return ele?.toLocaleLowerCase().split(" ")?.join("-")
    })
    const categoryData = {
        category: params.category || '',
        "sub-category": searchParams.sub_categories ? subCategories : [],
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
        <Suspense fallback={
            <div className="container-fluid mt-4">
                <ProductCardSkeleton count={4} />
            </div>}>
            {/* component */}
            <ProductLoader categoryData={categoryData} />
        </Suspense>
    );
}