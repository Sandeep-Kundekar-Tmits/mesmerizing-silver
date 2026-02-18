import { Suspense } from 'react';
import { GET_PRODUCT_META_DATA, GET_SPECIFIC_PRODUCT } from "@/constant";
import ProductLoadingSkeleton from '../../../../components/skeletons/ProductLoadingSkeleton';
import Product from './Product';
import ProductCartLoadingSkeleton from '../../../../components/skeletons/ProductCartLoadingSkeleton';

async function fetchProductData(productname) {
  const response = await fetch(GET_SPECIFIC_PRODUCT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ product: productname }),
  });


  if (!response.ok) {
    throw new Error(`Failed to fetch product (Status: ${response.status})`);
  }

  return response.json();
}
export async function generateMetadata({ params }) {
  try {
    const res = await fetch(GET_PRODUCT_META_DATA, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ product: params?.product }),
      cache: "no-store", // optional: disable caching if data changes often
    });

    // ✅ If API call failed (404, 500, etc.)
    if (!res.ok) {
      return {
        title: "Product Not Found | My Shop",
        description: "Sorry, this product is unavailable or does not exist.",
      };
    }

    const product = await res.json();

    // ✅ If product or meta data missing, use fallback
    const title = product?.meta_title?.trim()
      ? product.meta_title
      : " Mesmerizing Silver";
    const description = product?.meta_desc?.trim()
      ? product.meta_desc
      : "Discover amazing products at My Shop.";

    return {
      title,
      description,
      openGraph: {
        title,
        description,
      },
    };
  } catch (error) {
    // ✅ Handle network or parsing errors
    console.error("Error generating metadata:", error);
    return {
      title: "Mesmerizing Silver",
      description: "Explore the best products at My Shop.",
    };
  }
}


export default async function ProductPage({ params }) {
  const productData = await fetchProductData(params?.product);
  return (
    // <ProductCartLoadingSkeleton />
    <Suspense fallback={<ProductCartLoadingSkeleton />}>
      <Product product={productData} />;
    </Suspense>
  );
}