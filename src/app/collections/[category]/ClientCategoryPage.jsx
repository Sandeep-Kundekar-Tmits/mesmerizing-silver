"use client";
import CollectionLayout from "./CollectionLayout";
import { useState, useCallback, useEffect } from "react";
import ProductCategory from "./ProductCategory";
import { ProductFilter } from "../../../../components/ProductFilter";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
import ProductBreadcrubs from "../../../../components/ProductBreadcrubs";
import FilterSideBar from "../../../../components/Header/FilterSideBar";
import { Button, Spinner } from "reactstrap";
import { useCustomPostApi } from "@/hooks/CustomerHooks/useCustomPostApi";
import { GET_CATEGORY_PRODUCTS } from "@/constant";

const ClientCategoryPage = ({ productsList, productCount }) => {
    const pathname = usePathname();
    const params = useParams()
    const searchParams = useSearchParams()
    const [products, setProducts] = useState([]);
    const [showFilter, setShowFilter] = useState(false)
    const [currentPage, setCurrentPage] = useState(1);
    const [layout, setLayout] = useState("grid");
    // Extract category name from URL
    const categoryName = pathname ? pathname?.split("/")[2] : '';
    useEffect(() => {
        if (productsList) {
            setProducts([...productsList])
            setCurrentPage(1)
        }
    }, [productsList])

    // defining the get category product api
    const { postData: GetMoreProducts, data: newProducts, loading: newProductsLoading } = useCustomPostApi()

    //  load more function
    const LoadMoreProduct = async () => {
        let subCategories = searchParams.sub_categories?.split(",")?.map((ele) => {
            return ele?.toLocaleLowerCase().split(" ")?.join("-")
        })
        let newProducts = await GetMoreProducts(GET_CATEGORY_PRODUCTS, {
            category: params.category || '',
            "sub-category": searchParams.sub_categories ? subCategories : [],
            page: (currentPage + 1).toString(),
        });
        if (newProducts) {
            setCurrentPage(prevPage => prevPage + 1);
            setProducts([...products, ...newProducts?.products]);
        }
    };
    // Handle sorting
    const onSortChange = useCallback((e) => {
        const selectedType = e.target.value;

        setProducts(prevProducts => {
            // Create a new array before sorting to avoid mutating state directly
            const sortedProducts = [...prevProducts];

            switch (selectedType) {
                case "HighToLow":
                    return sortedProducts.sort((a, b) => parseFloat(b.mrp) - parseFloat(a.mrp));
                case "LowToHigh":
                    return sortedProducts.sort((a, b) => parseFloat(a.mrp) - parseFloat(b.mrp));
                default:
                    return sortedProducts;
            }
        });
    }, []);

    return (
        <CollectionLayout pathname={pathname}>
            <ProductBreadcrubs parent={"Home"} title={pathname.split("/")[2] || "Collections"} subTitle={pathname.split("/")[3]} productCount={productCount} totalProducts={products.length} />
            <ProductFilter
                OnSelectLayout={setLayout}
                layoutType={layout}
                onSortChange={onSortChange}
                onFilterOpen={() => { setShowFilter(true) }}
            />
            <ProductCategory
                data={products || []}
                layout={layout}
                category={categoryName}
            />
            {
                products.length < productCount && (
                    <div className="d-flex justify-content-center mb-2 mt-2 pb-2 bg-white">
                        <Button
                            variant="danger"
                            size="sm"
                            color="danger"
                            onClick={LoadMoreProduct}
                            className="rounded-2 m-auto px-4 fw-bold"
                            style={{
                                transition: 'all 0.3s',
                                ':hover': {
                                    transform: 'translateY(-2px)',
                                    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                                }
                            }}
                        >
                            {
                                newProductsLoading ? <div className="d-flex justify-content-center align-items-center">
                                    <Spinner>
                                        Loading...
                                    </Spinner>
                                    <span>loading...</span>
                                </div> : "Load More..."
                            }
                        </Button>
                    </div>
                )
            }
            {
                showFilter && <FilterSideBar toggle={() => {
                    setShowFilter(false)
                }}
                    isOpen={showFilter} pathname={pathname} />
            }
        </CollectionLayout>
    );
};

export default ClientCategoryPage;