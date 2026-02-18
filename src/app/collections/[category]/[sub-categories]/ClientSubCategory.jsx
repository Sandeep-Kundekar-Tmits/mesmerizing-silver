"use client";
import { useCallback, useEffect, useState } from "react"
import CollectionLayout from "../CollectionLayout"
import SubCategory from "./SubCategory"
import { ProductFilter } from "../../../../../components/ProductFilter";
import { usePathname, useRouter } from "next/navigation";
import ProductBreadcrumbs from "../../../../../components/ProductBreadcrubs";
import FilterSideBar from "../../../../../components/Header/FilterSideBar";
import { GET_CATEGORY_PRODUCTS } from "@/constant";
import { useCustomPostApi } from "@/hooks/CustomerHooks/useCustomPostApi";
import { Button, Spinner } from "reactstrap";
// client component
const ClientSubCategory = ({ productsList, productCount }) => {
    const navigate = useRouter()
    // calling product api
    const pathname = usePathname(); // Current path (e.g., '/dashboard')
    const [products, setProducts] = useState([])
    const [showFilter, setShowFilter] = useState(false)
    const [layout, setLayout] = useState("grid")
    const [currentPage, setCurrentPage] = useState(1);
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
        let newProducts = await GetMoreProducts(GET_CATEGORY_PRODUCTS, {
            category: params.category || '',
            "sub-category": searchParams.sub_categories ? [searchParams.sub_categories] : [],
            page: (currentPage + 1).toString(),
        });

        if (newProducts) {
            setCurrentPage(prevPage => prevPage + 1);
            setProducts([...products, ...newProducts?.products]);
        }
    };

    const onSortChange = useCallback((e) => {
        let selectedType = e.target.value

        setProducts((arr) => {
            let sortedArr = [...arr]
            switch (selectedType) {
                case "HighToLow":
                    return sortedArr.sort((a, b) => parseFloat(b.mrp) - parseFloat(a.mrp));
                case "LowToHigh":
                    return sortedArr.sort((a, b) => parseFloat(a.mrp) - parseFloat(b.mrp));
                default:
                    return sortedArr
            }
        });
    }, [])
    return (
        <CollectionLayout pathname={pathname}>
            <ProductBreadcrumbs parent={"Home"} title={pathname.split("/")[2] || "Collections"} subTitle={pathname.split("/")[3]} productCount={productCount} totalProducts={products.length} />
            <ProductFilter
                OnSelectLayout={(type) => {
                    setLayout(type)
                }}
                layoutType={layout}
                onSortChange={onSortChange}
                productCount={productCount}
                onFilterOpen={() => { setShowFilter(true) }}
            />
            <SubCategory
                data={products}
                layout={layout}
                category={pathname ? pathname?.split("/")[2] : ""}
                SubCategory={pathname ? pathname?.split("/")[3] : ""}
            // onViewProduct={}
            />  {/*  server component */}

            {
                products.length < productCount && (
                    <div className="d-flex justify-content-center mb-2 pb-2 mt-2 bg-white">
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
                    isOpen={showFilter}
                    pathname={pathname}
                />
            }
        </CollectionLayout>
    )
}
export default ClientSubCategory