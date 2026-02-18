"use client"
import '@fortawesome/fontawesome-free/css/all.min.css'
import { Card, CardImg, CardBody, CardTitle, CardText, Button, CardSubtitle, Spinner } from 'reactstrap';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import './ProductCard.css'; // Import custom CSS for hover effects
import Image from 'next/image';
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaRegHeart } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
// import imgsrc from "../../public/Ganersh_earings.png"
import imgsrc from "../../public/default.jpg"
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const ProductCard = ({
    IsCartAdded = false,
    loading = false,
    className = "",
    customStyle = {},
    image = null,
    title = "",
    price = 0,
    originalPrice = 0,
    rating = 0,
    subTitle = "",
    onAddToCart = () => { },
    isSmall = true,
    id = null,
    info = null
}) => {
    const [isHovered, setIsHovered] = useState(false);
    const router = useRouter();
    const productSlug = title.toLowerCase().split(" ").join("-");
    const productLink = id ? `/product/${id}/${productSlug}` : `/product/${productSlug}`;

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        onAddToCart();
    };

    const handleGoToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        router.push("/cart");
    };
    const discountPercentage = originalPrice > 0
        ? Math.round(((price - originalPrice) / originalPrice) * 100)
        : 0;
    return (
        <Link href={productLink} passHref style={{
            ...customStyle,
        }}>
            {isSmall ? (
                <Card
                    className={`position-relative product-card border p-2 shadow-sm ${className}`}
                    style={{
                        ...customStyle,
                        transition: 'all 0.3s ease',
                        borderRadius: '10px'
                    }}
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    <div className="position-relative" style={{
                        height: '70%',
                        overflow: 'hidden',
                        flex: '0 0 70%' // Ensures this takes exactly 70% of parent height
                    }}>
                        <img
                            src={image || imgsrc.src}
                            alt={title}
                            fill
                            style={{
                                height: "200px",
                                width: "100%",
                                margin: "auto",
                                objectFit: 'fill',
                                transition: 'transform 0.3s ease',
                                transform: isHovered ? 'scale(1.05)' : 'scale(1)'
                            }}

                        />

                        {/* Discount badge */}
                        {discountPercentage > 0 && (
                            <div className="position-absolute top-0 start-0 bg-danger text-white px-2 py-1 small fw-bold">
                                {discountPercentage}% OFF
                            </div>
                        )}


                        {/* Quick view button (shown on hover) */}
                        {/* {isHovered && (
                            <button
                                className="position-absolute top-0 end-0 bg-white rounded-circle border-0 p-2 d-flex align-items-center justify-content-center"
                                style={{ width: '32px', height: '32px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)', margin: '8px' }}
                                title="Quick View"
                            >
                                <IoSearchOutline size={14} />
                            </button>
                        )} */}
                    </div>

                    <CardBody className='pb-0 mb-0 mt-0 p-1' style={{
                        height: '30%',
                        overflow: 'hidden',
                        flex: '0 0 70%' // Ensures this takes exactly 70% of parent height
                    }}>
                        <CardTitle
                            className='text-dark fw-bold mb-1'
                            style={{
                                fontSize: "14px",
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis"
                            }}
                        >
                            {title}
                        </CardTitle>

                        {subTitle && (
                            <CardSubtitle className='text-muted small'>
                                {subTitle}
                            </CardSubtitle>
                        )}

                        <div className="d-flex align-items-center mt-0">
                            <span className="fw-bold text-dark h5 mb-0">₹{originalPrice.toLocaleString()}</span>
                            {originalPrice > 0 && (
                                // <span className="text-muted text-decoration-line-through small ms-2">₹{originalPrice.toLocaleString()}</span>
                                <span className="text-muted text-decoration-line-through small ms-2">₹{price.toLocaleString()}</span>
                            )}
                        </div>

                        {/* <Button
                            className={`w-100 mt-0 mb-2 rounded-pill border-0  bg-danger`}
                            style={{
                                height: '36px',
                                transition: 'all 0.3s ease',
                                transform: isHovered ? 'translateY(0)' : 'translateY(5px)',
                                opacity: isHovered ? 1 : 0.9
                            }}
                            disabled={loading}
                            onClick={IsCartAdded ? handleGoToCart : handleAddToCart}
                        >
                            {(isHovered && loading) ? (
                                <Spinner size="sm">Loading...</Spinner>
                            ) : (
                                <>
                                    <MdOutlineShoppingCart className="me-1" size={16} />
                                    {IsCartAdded ? "Go to Cart" : "Add to Cart"}
                                </>
                            )}
                        </Button> */}
                    </CardBody>
                    <CardBody className='hoverCard p-2 pb-2'>
                        <CardTitle className='text-secondary fw-bold mb-0 pb-0' style={{
                            fontSize: "14px",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis"
                        }} tag="h5">{title}</CardTitle>
                        <CardText style={{ marginTop: "0px" }}>
                            <span className="price h3" style={{ color: "#e31e24" }}>₹{originalPrice.toLocaleString()}</span>
                        </CardText>
                        <Button
                            className="product-button d-flex justify-content-center align-content-center w-100 rounded-1 border-0 bg-danger"
                            style={{ marginTop: "-15px" }}
                            disabled={loading}
                            onClick={IsCartAdded ? handleGoToCart : handleAddToCart}
                        >
                            {loading ? (
                                <Spinner size="sm">Loading...</Spinner>
                            ) : IsCartAdded ? "Go to Cart" : "Add to Cart"}
                        </Button>
                    </CardBody>
                </Card>
            ) : (
                <div className=" border p-2">
                    <div className="row g-3 align-items-stretch">
                        {/* Image Section */}
                        <div className="col-12 col-md-4 position-relative">
                            <CardImg
                                className="bg-white w-100 h-100 object-fit-cover rounded"
                                style={{ maxHeight: "250px" }}
                                src={image || imgsrc.src}
                                alt={title}
                            />
                            <div className="productImages shadow border position-absolute bottom-0 start-0 m-2 bg-white rounded">
                                <Image
                                    width={50}
                                    height={50}
                                    src={image || imgsrc}
                                    alt={title}
                                    unoptimized={true}
                                />
                            </div>
                        </div>

                        {/* Info Section */}
                        <div className="col-12 col-md-8 d-flex flex-column ">
                            {/* Title & Subtitle */}
                            <div>
                                <CardTitle
                                    className="text-dark fw-bold text-truncate"
                                    style={{ fontSize: "1.2rem" }}
                                    tag="h3"
                                >
                                    {title}
                                </CardTitle>
                                {subTitle && (
                                    <CardSubtitle
                                        className="text-muted pt-0 mt-0 mb-0 text-truncate"
                                        tag="h5"
                                    >
                                        {subTitle}
                                    </CardSubtitle>
                                )}
                            </div>

                            {/* Price Section */}
                            <div className="mb-0">
                                <span className="price h5 text-dark fw-bold">₹{originalPrice}</span>
                                {price > 0 && (
                                    <span className="original-price text-muted text-decoration-line-through ms-2 small">
                                        ₹{price}
                                    </span>
                                )}
                            </div>

                            {/* Stock & Weight Info */}
                            <div className="d-flex flex-wrap align-items-center mb-0 gap-2">
                                {info?.in_stock ? (
                                    <span className="text-success fw-bold d-flex align-items-center">
                                        <span
                                            className="dot bg-success rounded-circle me-1"
                                            style={{ width: "6px", height: "6px" }}
                                        ></span>
                                        In Stock
                                    </span>
                                ) : (
                                    <span className="text-danger fw-bold">Out of Stock</span>
                                )}
                                <span className="text-muted d-flex align-items-center">
                                    <i className="bi bi-box-seam me-1"></i>
                                    {info?.weight} {info?.weight_unit}
                                </span>
                            </div>

                            {/* Action Button */}
                            <div className='mt-2'>
                                <button
                                    className="btn btn-danger py-2 fw-medium rounded d-flex justify-content-center align-items-center"
                                    disabled={loading}
                                    onClick={IsCartAdded ? handleGoToCart : handleAddToCart}
                                    style={{width:"180px"}}
                                >
                                    {loading && isHovered ? (
                                        <Spinner size="sm">Loading...</Spinner>
                                    ) : IsCartAdded ? (
                                        "Go to Cart"
                                    ) : (
                                        "Add to Cart"
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

            )}
        </Link>
    );
};

export default ProductCard;