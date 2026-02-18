import { BASE_URL } from "@/constant"
import ProductCard from "../../../../../components/Card/ProductCard"
import ProductNotFound from "../../../../../components/ProductNotFound"
import { useDispatch, useSelector } from "react-redux"
import { useEffect } from "react"
import { AddTOCardApiCall } from "../../../../../store/actions/CartActions/AddToCardAction"
import { initializeDeviceId } from "@/utilities/DeviceId"
import defaultImg from "../../../../../public/default.jpg"
// server component
const SubCategory = ({ data, layout, category, SubCategory, onViewProduct }) => {
    const { CartResponse, CartLoading, CartError } = useSelector(state => state?.AddToCart)
    // getting cart ids
    const { CartIds } = useSelector(state => state?.AllCartDetails)

    const Dispatch = useDispatch()
    return (

        <div className={` container-fluid  ${layout === "grid" ? "row d-flex mt-4" : "mt-4"}`}>
            {
                data?.length >= 1 ?
                    data?.map((product, index) => {
                        return (
                            <div className={`${layout === "grid" ? "col-8 col-sm-6 col-md-6 col-lg-3 mb-4 " : "mt-3"}`}>
                                <ProductCard
                                    key={index}
                                    info={product}
                                    IsCartAdded={CartIds.includes(product?.id)}
                                    loading={CartLoading}
                                    image={typeof product?.first_image === "string" ? `${BASE_URL}${product?.first_image}` : defaultImg.src}
                                    title={product?.name}
                                    subTitle={product?.style}
                                    price={product?.mrp}
                                    originalPrice={product?.sale_price}
                                    rating={4.5}
                                    onAddToCart={() => {
                                        let payload = {
                                            product_id: product?.id,
                                            quantity: 1,
                                            device_id: initializeDeviceId()
                                        }
                                        Dispatch(AddTOCardApiCall(payload))
                                    }}
                                    customStyle={{ minWidth: "300px" }}
                                    isSmall={layout === "grid"}
                                />
                            </div>
                        )
                    }) : <ProductNotFound category={category} subCategory={SubCategory} />
            }

        </div>
    )
}
export default SubCategory