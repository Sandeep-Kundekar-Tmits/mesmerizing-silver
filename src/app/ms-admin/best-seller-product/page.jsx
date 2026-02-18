"use client"
import { Container } from "reactstrap"
import { debounce } from 'lodash';
import BestSellerProductListTable from "../../../../components/BestSellers/BestSellerProductListTable";
import { usePostApiCall } from "@/hooks/usePostApi";
import PlaceholderTable from "../../../../Loaders/TableLoaderSkeleton";
import { useEffect, useState } from "react";
import { ADMIN_ADD_PRODUCTS_TO_HOT_SELLER, ADMIN_DELETE_BEST_SELLER_PRODUCT, ADMIN_GET_HOT_SELLER_PRODUCTS, ADMIN_SEARCH_PRODUCT_BY_NAME } from "@/constant";
import DeleteConfirmationModal from "../../../../components/categoryManagement/DeleteConfirmationModal";
import { useGetApiCall } from "@/hooks/useGetApi";
const Page = () => {
    const [SelectedTitle, setSelectedTitle] = useState("")
    const [SelectedProduct, setSelectedproduct] = useState(null)
    const Toggle = () => setSelectedTitle("")
    // get all hot seller products
    const { postData: GetHotSellerProducts, data: HotSellerProducts, loading: HotSellerLoading } = usePostApiCall(true)
    // search product by name
    const { postData: SearchProductByname } = usePostApiCall(true)
    // add product in to the hot seller product
    const { postData: AddProductsToHotSeller, loading: AddedProductLoading } = usePostApiCall(true, "Products Updated successfully")
    // delete  seller product api (calling the get api)
    const { apifunc: DeleteBestSellerProduct, loading: DeleteSellingproductLoading } = useGetApiCall(true, "Deleted Successfully")
    const [HotSellerProductsState, setHotSellerProductsState] = useState([])
    useEffect(() => {
        GetHotSellerProducts(ADMIN_GET_HOT_SELLER_PRODUCTS, {})
    }, [])

    useEffect(() => {
        if (HotSellerProducts) {
            setHotSellerProductsState(HotSellerProducts)
        }
    }, [HotSellerProducts])





    const [SelectedOptions, setSelectedOptions] = useState([])
    // Debounced version of the API call (300ms delay)
    const debouncedSearch = debounce(
        async (inputValue, callback) => {
            try {
                const data = await SearchProductByname(ADMIN_SEARCH_PRODUCT_BY_NAME, {
                    product: inputValue
                });
                callback(data.map(item => ({ label: item.name, value: item.id })));
            } catch (error) {
                console.error("Search failed:", error);
                callback([]);
            }
        },
        300
    );

    const onInputChange = (selectedOpt) => {
        setSelectedOptions([...selectedOpt])
    }
    const AddProducts = async () => {
        let isSuccess = await AddProductsToHotSeller(ADMIN_ADD_PRODUCTS_TO_HOT_SELLER, {
            "products": SelectedOptions.map((ele) => ele?.value)
        })

        if (isSuccess) {
            setSelectedOptions([])
            GetHotSellerProducts(ADMIN_GET_HOT_SELLER_PRODUCTS, {})
        }
    }

    // calling delete api
    const DeleteSellerProduct = async () => {
        let isDeleted = await DeleteBestSellerProduct(`${ADMIN_DELETE_BEST_SELLER_PRODUCT}${SelectedProduct?.id}`)
        if (isDeleted) {
            setHotSellerProductsState((arr) => {
                return arr.filter((ele) => {
                    return ele?.id !== SelectedProduct?.id
                })
            })
            setSelectedTitle("")
        }
    }


    const Component = [
        {
            title: "delete_product",
            Comp: <DeleteConfirmationModal
                categoryName={`${SelectedProduct?.name} From best seller`}
                toggle={Toggle}
                loading={DeleteSellingproductLoading}
                handleDelete={DeleteSellerProduct} />
        }
    ]

    const ReturnComponent = (title) => {
        let component = Component.find((ele) => ele?.title === title)
        if (component) {
            return component.Comp
        }
        return <></>
    }


    //  delete product 
    const ShowDeleteProduct = (data) => {
        setSelectedTitle("delete_product")
        setSelectedproduct(data)
    }
    return (
        <Container fluid className="py-4 border-0">
            <div className="d-flex justify-content-between container-fluid">
                <h3>Best Selling Products Management</h3>
            </div>
            {
                HotSellerLoading ?
                    <PlaceholderTable />
                    : <BestSellerProductListTable
                        data={HotSellerProductsState}
                        selectedProducts={SelectedOptions}
                        loadProductOptions={(inputValue, callback) => debouncedSearch(inputValue, callback)}
                        handleProductSelect={onInputChange} // selecting the products from dropdown
                        handleAddProducts={AddProducts}
                        addProductLoading={AddedProductLoading}
                        DeleteProduct={ShowDeleteProduct}
                    />
            }

            {
                //  returned models
                ReturnComponent(SelectedTitle)
            }
        </Container>
    )
}
export default Page
