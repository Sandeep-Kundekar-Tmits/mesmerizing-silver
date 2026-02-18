import { Button, Input, ListGroupItem, Badge } from "reactstrap"
import Link from "next/link"
import { BASE_URL } from "@/constant"
import defaultImg from "../../public/default.jpg"
import { useEffect } from "react"
const SmallProductCard = ({ data, quantity }) => {
    return (
        <ListGroupItem className="p-3 h-auto border-0 shadow-sm mb-2 rounded">
            <div className="d-flex m-0 p-0">
                {/* Product Image - Responsive handling */}
                <div className="flex-shrink-0 me-3" style={{
                    width: '100px',
                    height: '100px',
                    backgroundColor: '#f8f9fa',
                    borderRadius: '8px',
                    overflow: 'hidden'
                }}>
                    <picture>
                        {/* Mobile image source with proper fallback */}
                        <source
                            media="(max-width: 768px)"
                            srcSet={
                                data?.first_image_m
                                    ? `${BASE_URL}/${data.first_image_m.replace(/^\//, '')}`
                                    : data?.first_image
                                        ? `${BASE_URL}/${data.first_image.replace(/^\//, '')}`
                                        : defaultImg.src
                            }
                        />

                        {/* Desktop image source */}
                        <source
                            media="(min-width: 769px)"
                            srcSet={
                                data?.first_image
                                    ? `${BASE_URL}/${data.first_image.replace(/^\//, '')}`
                                    : defaultImg.src
                            }
                        />

                        {/* Fallback image with error handling */}
                        <img
                            src={
                                data?.first_image
                                    ? `${BASE_URL}/${data.first_image.replace(/^\//, '')}`
                                    : defaultImg.src
                            }
                            alt={data?.name || "Product image"}
                            className="img-fluid h-100 w-100 object-fit-cover"
                            loading="lazy"
                            decoding="async"
                            onError={(e) => {
                                e.currentTarget.src = defaultImg.src;
                                e.currentTarget.alt = "Default product image";
                            }}
                        />
                    </picture>
                </div>

                {/* Product Details */}
                <div className="flex-grow-1">
                    <div className="d-flex justify-content-between align-items-start">
                        <div>
                            <h5 className="pb-0 mb-0">
                                <Link href={`/product/${data?.slug}`} className="mb-0 fw-bold text-dark">{data?.name}</Link>
                            </h5>
                        </div>
                    </div>

                    {/* Weight and Stock Status */}
                    <div className="d-flex justify-content-between align-items-center">
                        {/* <span className="text-muted">Weight: <span className="fw-medium text-dark">{data?.weight} {data?.weight_unit}</span></span> */}
                   
                    </div>

                    {/* Quantity Controls */}
                    <div className="d-flex justify-content-between align-items-center pt-2">


                        <div className="text-end d-flex">
                            <div className="fw-bold me-2">Price</div>
                            <div className="fw-bold h6 mb-0">₹{parseInt(data?.sale_price).toFixed(2)}</div>
                        </div>
                             {data?.in_stock ? (
                            <Badge color="" className="border text-danger" style={{ height: "24px" }}>
                                In Stock
                            </Badge>
                        ) : (
                            <Badge color="" className="border text-danger" style={{ height: "24px" }}>
                                Out of Stock
                            </Badge>
                        )}
                    </div>
                </div>
            </div>
        </ListGroupItem>
    )
}

export default SmallProductCard