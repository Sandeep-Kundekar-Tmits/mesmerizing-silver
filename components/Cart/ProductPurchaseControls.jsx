"use client"

import { useDispatch, useSelector } from "react-redux"
import { AddTOCardApiCall } from "../../store/actions/CartActions/AddToCardAction"
import { useCallback, useMemo, useState } from "react"
import { Spinner } from "reactstrap"
import { initializeDeviceId } from "@/utilities/DeviceId"
import { TiShoppingCart } from "react-icons/ti";
import { useRouter } from "next/navigation"
import { AiOutlineThunderbolt } from "react-icons/ai"

const ProductPurchaseControls = ({ product }) => {

    const navigate = useRouter()
    const Dispatch = useDispatch()
    const [quantity, setQuantity] = useState(1)

    // add to cart info
    const { CartResponse, CartLoading, CartError } = useSelector(state => state?.AddToCart)
    // getting the added cart product ids
    const { CartIds } = useSelector(state => state?.AllCartDetails)

    //  add to cart api call 
    const AddToCart = () => {
        let payload = {
            product_id: product?.id,
            quantity: quantity,
            device_id: initializeDeviceId()
        }
        Dispatch(AddTOCardApiCall(payload))
    }

    // quantity increament
    const IncreamentQuantity = useCallback(() => {
        setQuantity(quantity + 1)
    }, [quantity])

    // quantity decreament
    const DecreamentQuantity = useCallback(() => {
        setQuantity(quantity - 1)
    }, [quantity])


    // checking is product already added in to the cart

    let IsCartAdded = useMemo(() => {
        return CartIds?.includes(product?.id)
    }, [product?.id, CartIds])
    return (
        <div>
            {
                // if cart is already in to the cart then dont shwow  the quantity buttons
                !IsCartAdded &&
                <div className="mb-3">
                    <label htmlFor="quantity" className="font-weight-bold small mb-1 d-block">
                        Quantity
                    </label>
                    <div className="d-flex align-items-center" style={{ maxWidth: '150px' }}>
                        <button
                            className="btn btn-light border p-0 px-3 rounded-circle d-flex align-items-center justify-content-center"
                            style={{
                                height: '38px',
                                width: '38px',
                                borderRight: 'none',
                                backgroundColor: '#f8f9fa'
                            }}
                            disabled={quantity <= 1 || CartLoading}
                            onClick={DecreamentQuantity}
                        >
                            <span style={{ fontSize: '1.25rem', lineHeight: 1, marginTop: "4px" }}>−</span>
                        </button>
                        <input
                            type="text"
                            className="text-center border-0 px-0 form-control"
                            value={quantity}
                            min="1"
                            style={{
                                height: '38px',
                                width: '50px',
                                borderRadius: 0,
                                borderColor: '#ced4da',
                                fontWeight: 500
                            }}
                            readOnly
                        />
                        <button
                            className="btn btn-light border p-0 px-3 rounded-circle d-flex align-items-center justify-content-center"
                            style={{
                                height: '38px',
                                width: '38px',
                                borderLeft: 'none',
                                backgroundColor: '#f8f9fa'
                            }}
                            onClick={IncreamentQuantity}
                        >
                            <span style={{ fontSize: '1.1rem', lineHeight: 2, marginTop: "4px" }}>+</span>
                        </button>
                    </div>
                </div>
            }


            <div className="d-flex flex-wrap gap-2 mb-2">
                {
                    // if cart is already added then show go to cart button
                    IsCartAdded ? <div className="d-flex gap-2">
                        <button
                            className="btn btn-danger px-2 text-uppercase fw-bold rounded d-flex justify-content-center align-items-center align-content-center"
                            style={{ letterSpacing: "1px", transition: "all 0.3s ease", borderWidth: "2px", minWidth: "180px" }}
                            disabled={CartLoading}
                            onClick={() => { navigate.push("/cart") }}
                        >
                            <div className="d-flex p-0 justify-content-center align-content-center align-items-center">
                                <p className=" mb-0 text-white pb-0"> Go To Cart</p>
                                <TiShoppingCart className="ps-2 pb-1" style={{ width: "30px", height: "30px" }} /> </div>
                        </button>
                        {/* <button
                                className="btn btn-primary  py-2 px-2 text-uppercase fw-bold rounded"
                                style={{ letterSpacing: "1px", transition: "all 0.3s ease" }}
                            >
                                <div className="d-flex p-0 justify-content-center align-content-center align-items-center">
                                    <p className=" mb-0 text-white pb-0"> Buy Now</p>
                                    <AiOutlineThunderbolt className="ps-2 pb-1 " style={{ width: "30px", height: "30px" }} />
                                </div>
                            </button> */}
                    </div>
                        :
                        <div className="d-flex gap-2">

                            <button
                                className="btn btn-danger px-2 text-uppercase fw-bold rounded d-flex justify-content-center align-content-center align-items-center"
                                style={{ letterSpacing: "1px", transition: "all 0.3s ease", borderWidth: "2px", minWidth: "180px" }}
                                disabled={CartLoading}
                                onClick={AddToCart}
                            >
                                {
                                    CartLoading ? <Spinner>
                                        Loading...
                                    </Spinner> : <div className="d-flex p-0 justify-content-center align-content-center"> <p className=" mb-0 text-white">Add to Cart</p> <TiShoppingCart className="ps-2 pb-1" style={{ width: "30px", height: "30px" }} /> </div>
                                }
                            </button>
                            {/* <button
                                className="btn btn-primary  py-2 px-2 text-uppercase fw-bold rounded"
                                style={{ letterSpacing: "1px", transition: "all 0.3s ease" }}
                            >
                                <div className="d-flex p-0 justify-content-center align-content-center align-items-center">
                                    <p className=" mb-0 text-white pb-0 mb-1"> Buy Now</p>
                                    <AiOutlineThunderbolt className="ps-2 pb-1 " style={{ width: "30px", height: "30px" }} />
                                </div>
                            </button> */}
                        </div>


                }
                {/* <button
                    className="btn btn-danger px-2 text-uppercase fw-bold rounded d-flex justify-content-center align-content-center"
                    style={{ letterSpacing: "1px", transition: "all 0.3s ease", borderWidth: "2px", minWidth: "180px" }}
                    disabled={CartLoading}
                    onClick={AddToCart}
                >
                    {
                        CartLoading ? <Spinner>
                            Loading...
                        </Spinner> : <div className="d-flex p-0 justify-content-center align-content-center"> <p className=" mb-0 text-white">Add to Cart</p> <TiShoppingCart className="ps-2 pb-1" style={{ width: "30px", height: "30px" }} /> </div>
                    }
                </button> */}
                {/* <button
                    className="btn btn-danger py-2 px-2 text-uppercase fw-bold rounded"
                    style={{ letterSpacing: "1px", transition: "all 0.3s ease" }}
                >
                    Buy Now
                </button> */}
            </div>
        </div>
    )
}

export default ProductPurchaseControls