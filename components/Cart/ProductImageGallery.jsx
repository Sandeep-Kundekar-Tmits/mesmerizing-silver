"use client"
import { useState, useRef, useEffect } from 'react';

import defaultImg from "../../public/default.jpg"
import { Card } from 'reactstrap';
import { BASE_URL } from '@/constant';

const ProductImageGallery = ({ product }) => {
    const [mainImageIndex, setMainImageIndex] = useState(0);
    const [showPreview, setShowPreview] = useState(false);
    const [width, setWidth] = useState(null)
    const [previewPosition, setPreviewPosition] = useState({ x: 0, y: 0 });
    const [zoomLevel, setZoomLevel] = useState(1);
    const mainImageRef = useRef(null);

    useEffect(() => {
        let Innerwidth = window.innerWidth
        setWidth(Innerwidth)
    }, [])
    const handleThumbnailHover = (index) => {
        setMainImageIndex(index);
    };

    const handleMouseMove = (e) => {
        if (!mainImageRef.current) return;

        const { left, top, width, height } = mainImageRef.current.getBoundingClientRect();
        const x = ((e.clientX - left) / width) * 100;
        const y = ((e.clientY - top) / height) * 100;

        setPreviewPosition({ x, y });

        // Adjust zoom level based on movement (optional)
        const newZoom = Math.min(3, 1 + (Math.abs(x - 50) + Math.abs(y - 50)) / 50);
        setZoomLevel(newZoom);
    };

    const handleMouseEnter = () => {
        if (width >= 768) {
            setShowPreview(true);
        }
    };

    const handleMouseLeave = () => {
        setShowPreview(false);
        setZoomLevel(1);
    };

    const getMainImage = () => {
        if (!product?.images || product.images.length === 0) {
            return {
                src: defaultImg.src,
                alt: 'Product image'
            };
        }

        const mainImage = product.images[mainImageIndex];
        return {
            src: `${BASE_URL}/${mainImage.src}`,
            alt: mainImage.alt_text || product?.name || 'Product image'
        };
    };

    const mainImage = getMainImage();

    return (
        <Card className="h-100 border-0">
            {/* Main image container */}
            <div
                className="position-relative"
                style={{
                    height: '100%',
                    width: '100%',
                    cursor: "pointer",
                }}
                onMouseMove={handleMouseMove}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                ref={mainImageRef}
            >
                <img
                    src={mainImage.src}
                    alt={mainImage.alt}
                    style={{
                        width: '100%',
                        height: '100%',
                        // objectFit:"fill",
                        // objectFit: 'contain', // For full containment
                        objectFit: 'cover', // Use this if you want to fill the container (may crop)
                        minWidth: '100%',
                        minHeight: '100%',
                        maxWidth: 'none',
                        maxHeight: 'none'
                    }}
                    className='ps-0'
                />

                {/* Preview overlay */}
                {showPreview && product?.images?.length > 0 && (
                    <div
                        className="position-absolute overflow-hidden"
                        style={{
                            width: '400px',
                            height: '400px',
                            top: '50%',
                            left: '140%',
                            transform: 'translate(-50%, -50%)',

                            borderRadius: '4px',
                            backgroundColor: 'white',
                            zIndex: 10,
                            pointerEvents: 'none',
                            // display: 'none', // Initially hidden
                            opacity: showPreview ? 1 : 0,
                            transition: 'opacity 0.3s',
                            boxShadow: '0 0 10px rgba(0,0,0,0.2)'
                        }}
                    >
                        <img
                            src={mainImage.src}
                            alt={`Zoomed ${mainImage.alt}`}
                            style={{
                                position: 'absolute',
                                transform: `scale(${zoomLevel})`,
                                transformOrigin: `${previewPosition.x}% ${previewPosition.y}%`,
                                width: '100%',
                                height: '100%',
                                objectFit: 'contain'
                            }}
                        />
                    </div>
                )}


            </div>

            {/* Thumbnail gallery */}
            {product?.images?.length >= 1 && (
                <div className="d-flex mt-2 flex-wrap">
                    {product.images.map((image, index) => (
                        <div
                            key={index}
                            className="position-relative  mb-1"
                            onMouseEnter={() => handleThumbnailHover(index)}
                            style={{
                                border: mainImageIndex === index ? '2px solid #007bff' : '1px solid #ddd',
                                borderRadius: '4px',
                                transition: 'border 0.2s',
                                cursor: 'pointer'
                            }}
                        >
                            <img
                                src={`${BASE_URL}/${image.src}` || defaultImg.src}
                                alt={image.alt_text || `Thumbnail ${index + 1}`}
                                style={{
                                    width: '80px',
                                    height: '80px',
                                    objectFit: 'cover',
                                    opacity: mainImageIndex === index ? 1 : 0.7,
                                    transition: 'opacity 0.2s'
                                }}
                            />
                        </div>
                    ))}
                </div>
            )}
        </Card>
    );
};

export default ProductImageGallery;