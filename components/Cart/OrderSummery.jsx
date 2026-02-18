import Link from "next/link"
import { Alert, Button, Card, CardBody, CardTitle, Spinner } from "reactstrap"
import OrderSummarySkeleton from "../skeletons/OrderSummarySkeleton"
import { BASE_URL } from "@/constant"
import defaultImg from "../../public/default.jpg"
import { FaCircleCheck } from "react-icons/fa6"
import { useEffect, useState } from "react"
import StatusAlert from "../StatusAlert"
import CouponDiscountDisplay from "../CouponDiscountDisplay"

const OrderSummery = ({ isSticky = false,
    showCheckout = true,
    ammount,
    ProceedToCheckout,
    PayAmount,
    data,
    loading = false,
    onApplyCouponCode,
    couponCodeStatus = null,
    ApplyCouponCodeLoading = false,
    RemoveCouponCode }) => {

    const [CouponCode, setCouponCode] = useState("")

    useEffect(() => {
        if (couponCodeStatus?.status === "success") {
            setCouponCode("")
        }
    }, [couponCodeStatus?.status])

    return (
        <>
            {
                loading ? <OrderSummarySkeleton /> :
                    <Card className="border" style={isSticky ? { width: "320px" } : {}}>
                        <CardBody className="p-3">  {/* Reduced padding from p-4 to p-3 */}
                            {/* Coupon Code Section */}

                            {

                                !showCheckout && <div className="mt-2 mb-2">  {/* Reduced margin */}
                                    <div className="input-group rounded w-100 mb-2" style={{ height: '40px' }}>  {/* Reduced height */}
                                        <input
                                            type="text"
                                            className="form-control z-0 form-control-sm border-start rounded-start-2 w-75"  // Added form-control-sm
                                            placeholder="Enter coupon code"
                                            aria-label="Coupon code"
                                            value={CouponCode}
                                            onChange={(e) => setCouponCode(e.target.value)}
                                        />
                                        <button
                                            className="btn btn-danger  btn-sm border-end rounded-end-2 w-25 d-flex justify-content-center align-items-center"  // Added btn-sm
                                            type="button"
                                            onClick={() => onApplyCouponCode(CouponCode)}
                                            color=""
                                            disabled={CouponCode?.length <= 2 || ApplyCouponCodeLoading}
                                        >
                                            {
                                                ApplyCouponCodeLoading ? <div className="d-flex justify-content-center align-items-center">
                                                    <Spinner size="sm">
                                                        Loading...
                                                    </Spinner>
                                                    <span className="small">Applying...</span>

                                                </div> : " Apply"
                                            }

                                        </button>
                                    </div>
                                    {
                                        couponCodeStatus?.status === "error" &&
                                        <StatusAlert
                                            type="error"
                                            message={couponCodeStatus?.message}
                                            onClose={async () => {
                                                let isRemoved = await RemoveCouponCode()
                                                if (isRemoved) {
                                                    setCouponCode("")
                                                }
                                            }}
                                        />

                                    }
                                    {/* <div className="d-flex justify-content-between mb-1 text-danger" style={{ display: 'none', fontSize: '0.85rem' }}>
                                            <span>Discount (SUMMER10)</span>
                                            <span>-₹264.70</span>
                                        </div> */}
                                </div>
                            }
                            <CardTitle className="mb-3 d-flex justify-content-between align-content-center" >
                                <h1 style={{ fontSize: "18px" }}> Order Summary</h1>
                                <small className="text-muted small">{data?.items?.length} items</small>
                            </CardTitle>

                            {/* Product List */}
                            <div className="mb-3 border-bottom pb-2 overflow-y-scroll" style={{ height: "200px" }}>  {/* Reduced margin and padding */}

                                {
                                    !isSticky && <>
                                        {
                                            data?.items?.map((ele) => {
                                                return (
                                                    <div className="d-flex justify-content-between mb-2 align-items-center">  {/* Reduced margin */}
                                                        <div className="d-flex align-items-center">
                                                            <picture>
                                                                {/* Mobile image source */}
                                                                <source
                                                                    media="(max-width: 768px)"
                                                                    srcSet={
                                                                        ele?.img_m
                                                                            ? `${BASE_URL}/${ele.img_m.replace(/^\/+/, '')}`
                                                                            : ele?.img
                                                                                ? `${BASE_URL}/${ele.img.replace(/^\/+/, '')}`
                                                                                : defaultImg.src
                                                                    }
                                                                />

                                                                {/* Desktop image source */}
                                                                <source
                                                                    media="(min-width: 769px)"
                                                                    srcSet={
                                                                        ele?.img
                                                                            ? `${BASE_URL}/${ele.img.replace(/^\/+/, '')}`
                                                                            : defaultImg.src
                                                                    }
                                                                />

                                                                {/* Fallback image */}
                                                                <img
                                                                    src={
                                                                        ele?.img
                                                                            ? `${BASE_URL}/${ele.img.replace(/^\/+/, '')}`
                                                                            : defaultImg.src
                                                                    }
                                                                    alt={ele?.name || "Product image"}
                                                                    className="rounded me-2 border"
                                                                    width="50"
                                                                    height="50"
                                                                    loading="lazy"
                                                                    decoding="async"
                                                                    onError={(e) => {
                                                                        e.currentTarget.src = defaultImg.src;
                                                                    }}
                                                                />
                                                            </picture>
                                                            <div>
                                                                <div style={{ fontWeight: '500', fontSize: '0.9rem' }}>{ele?.name}</div>  {/* Reduced font size */}
                                                                <small className="text-muted" style={{ fontSize: '0.75rem' }}>{ele?.style}</small>  {/* Reduced font size */}
                                                            </div>
                                                        </div>
                                                        <div style={{ display: 'flex', alignItems: 'center', fontWeight: '500', fontSize: '0.9rem' }}>
                                                            <span style={{ marginRight: '4px' }}>₹</span>
                                                            <span>{ele?.total?.toFixed(2)}</span>
                                                        </div>
                                                        {/* Reduced font size */}
                                                    </div>

                                                )
                                            })
                                        }
                                    </>
                                }

                            </div>

                            {/* Price Breakdown */}
                            <div className="mb-3">  {/* Reduced margin */}
                                <div className="d-flex justify-content-between mb-1">  {/* Reduced margin */}
                                    <span className="text-muted" style={{ fontSize: '0.85rem' }}>Subtotal ({data?.items?.length} items)</span>  {/* Reduced font size */}
                                    <span style={{ fontSize: '0.85rem' }}>₹{data?.subtotal?.toFixed(2)}</span>
                                </div>
                                <div className="d-flex justify-content-between mb-1">
                                    <span className="text-muted" style={{ fontSize: '0.85rem' }}>Shipping</span>
                                    <span className="text-success" style={{ fontSize: '0.85rem' }}>{data?.shipping === 0.0 ? "Free" : data?.shipping}</span>
                                </div>
                                {/* <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted" style={{ fontSize: '0.85rem' }}>Tax</span>
                        <span style={{ fontSize: '0.85rem' }}>₹352.00</span>
                    </div> */}




                                {/* <hr className="my-2" />  */}
                                {/* Reduced margin */}

                                {/* Discount Display - hidden by default */}
                                {
                                    (couponCodeStatus && couponCodeStatus?.status === "success") &&
                                    // <StatusAlert
                                    //     type="success"
                                    //     message={couponCodeStatus?.message}
                                    //     onClose={async () => {
                                    //         let isRemoved = await RemoveCouponCode()
                                    //         if (isRemoved) {
                                    //             setCouponCode("")
                                    //         }
                                    //     }}
                                    // />
                                    // <div className="d-flex justify-content-between mb-1 fw-bolder">
                                    //     <span className=" text-success" style={{ fontSize: '0.85rem' }}>Coupon ({CouponCode})</span>
                                    //     <span className="text-success" style={{ fontSize: '0.85rem' }}>-{couponCodeStatus?.discountAmount}</span>
                                    // </div>
                                    <CouponDiscountDisplay
                                        CouponCode={couponCodeStatus?.Coupon}
                                        couponCodeStatus={{
                                            discountAmount: couponCodeStatus?.discountAmount,
                                            message: couponCodeStatus?.message

                                        }}
                                        onRemoveCoupon={async () => {
                                            let isRemoved = await RemoveCouponCode()
                                            if (isRemoved) {
                                                setCouponCode("")
                                            }
                                        }}
                                    />
                                }
                                <div className="d-flex justify-content-between mb-2 mt-2">
                                    <span style={{ fontWeight: '600', fontSize: '1rem' }}>Total</span>  {/* Reduced font size */}
                                    <span style={{ fontWeight: '600', fontSize: '1rem' }}>₹{data?.total?.toFixed(2)}</span>
                                </div>

                            </div>
                            {

                                showCheckout ? <>

                                    <Button
                                        color="danger"
                                        size="sm"  // Changed from lg to sm
                                        block
                                        className="mb-2 py-1 rounded-1 "  // Reduced padding and margin
                                        style={{
                                            fontWeight: '500',
                                            letterSpacing: '0.5px',
                                            border: 'none',
                                            fontSize: '0.9rem'  // Added font size
                                        }}
                                        onClick={ProceedToCheckout}
                                    >
                                        Proceed to Checkout
                                    </Button>

                                    <div className="text-center">
                                        <small className="text-muted" style={{ fontSize: '0.75rem' }}>  {/* Reduced font size */}
                                            or <Link href="/" className="text-dark" style={{ textDecoration: 'underline' }}>continue shopping</Link>
                                        </small>
                                    </div>
                                </> : <Button
                                    color="danger"
                                    size="sm"  // Changed from lg to sm
                                    block
                                    className="mb-2 py-1 rounded-1 "  // Reduced padding and margin
                                    style={{
                                        fontWeight: '500',
                                        letterSpacing: '0.5px',
                                        border: 'none',
                                        fontSize: '0.9rem'  // Added font size
                                    }}
                                    onClick={PayAmount}
                                >
                                    Pay {ammount} ₹
                                </Button>
                            }

                        </CardBody>
                    </Card>
            }
        </>
    )
}

export default OrderSummery