"use client"
import '@fortawesome/fontawesome-free/css/all.min.css'
import { Card, CardImg, CardBody, CardTitle, CardText, Button, CardSubtitle, Spinner } from 'reactstrap';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import './ProductCard.css'; // Import custom CSS for hover effects
import Image from 'next/image';
import { MdOutlineShoppingCart } from "react-icons/md";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { IoSearchOutline } from "react-icons/io5";
import defaultImg from "../../public/default.jpg"
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const SmallSearchProductCard = ({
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
    onClick = () => { },
    isSmall = true,
    id = null,
    info = null
}) => {
    const router = useRouter();
    const [isHovered, setIsHovered] = useState(false);

    const productSlug = title.toLowerCase().split(" ").join("-");
    const productLink = id ? `/product/${id}/${productSlug}` : `/product/${productSlug}`;

    const handleAddToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        onAddToCart();
        // onClick()
    };

    const handleGoToCart = (e) => {
        e.preventDefault();
        e.stopPropagation();
        onClick()
        router.push("/cart");
    };





    const discountPercentage = originalPrice > 0
        ? Math.round(((price - originalPrice) / originalPrice) * 100)
        : 0;

    return (
        <Link href={productLink} passHref onClick={onClick}>
            <Card
                className={`position-relative product-card border-0 p-2 shadow-sm ${className}`}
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
                        src={image || defaultImg.src}
                        alt={title}
                        fill

                        style={{
                            width:"auto",
                            height: "150px",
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
                            overflow: "hidden",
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

                        {price > 0 && (
                            // <span className="text-muted text-decoration-line-through small ms-2">₹{originalPrice.toLocaleString()}</span>
                            <span className="text-muted text-decoration-line-through small ms-2">₹{price.toLocaleString()}</span>

                        )}
                    </div>

                </CardBody>
                <CardBody className='hoverCard p-2 pb-0'>
                    <CardTitle className='text-secondary fw-bold mb-0 pb-0' style={{
                        fontSize: "14px",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis"
                    }} tag="h5">{title}</CardTitle>
                    <CardText style={{ marginTop: "0px" }}>
                        <span className="price h3 p-0 m-0 mb-0 pb-0" style={{ color: "#e31e24" }}>₹{originalPrice}</span>
                    </CardText>
                    <Button
                        className="product-button d-flex justify-content-center align-content-center w-100 rounded-1 border-0 bg-danger"
                        style={{
                            marginTop: "-15px", height: '36px',
                            transition: 'all 0.3s ease',
                            transform: isHovered ? 'translateY(0)' : 'translateY(5px)',
                            opacity: isHovered ? 1 : 0.9
                        }}
                        disabled={loading}
                        onClick={IsCartAdded ? handleGoToCart : handleAddToCart}
                    >
                        {(isHovered && loading) ? (
                            <Spinner size="sm">Loading...</Spinner>
                        ) : IsCartAdded ? "Go to Cart" : "Add to Cart"}
                    </Button>
                </CardBody>
            </Card>
        </Link>
    );
};

export default SmallSearchProductCard;