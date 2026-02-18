"use client";

import { useEffect, useState } from "react";
import Breadcrubs from "../../../../components/Breadcrubs";
import { usePathname } from "next/navigation";
import { GET_SPECIFIC_PRODUCT } from "@/constant";
import Link from "next/link";

export default function Layout({ children }) {
  const pathname = usePathname();
  const ProductName = pathname?.split("/")[2] || "Product";

  const [category, setCategory] = useState(null);
  const [subCategory, setSubCategory] = useState(null);

  useEffect(() => {
    async function loadProduct() {
      const response = await fetch(GET_SPECIFIC_PRODUCT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product: ProductName }),
      });
      const product = await response.json();

      if (product?.product_category?.length > 0) {
        const cat = product.product_category[0].category;
        const subCat = product.product_category[0].sub_category;

        setCategory(cat);
        setSubCategory(subCat);
      }
    }
    loadProduct();
  }, [ProductName]);

  return (
    <div className="bg-white" style={{ minHeight: "100vh" }}>
      <Breadcrubs
        parent={
          <>
            {category && (
              <Link
                href={`/collections/${category.name
                  .toLowerCase()
                  .replace(/\s+/g, "_")}`}
              >
                {category.name}
              </Link>
            )}
            {category && subCategory && " / "}
            {subCategory && (
              <Link
                href={`/collections/${category?.name
                  .toLowerCase()
                  .replace(/\s+/g, "-")}/${subCategory.name
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`}
              >
                {subCategory.name}
              </Link>
            )}
          </>
        }
        title={<Link href={`/product/${ProductName}`}>{ProductName}</Link>}
        // subTitle={ProductName}
      />
      {children}
    </div>
  );
}
