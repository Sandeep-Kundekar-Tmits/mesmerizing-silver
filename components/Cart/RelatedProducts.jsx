"use client"

import { BASE_URL } from "@/constant"
import ProductCard from "../Card/ProductCard"
import { useDispatch, useSelector } from "react-redux"
import { initializeDeviceId } from "@/utilities/DeviceId"
import { AddTOCardApiCall } from "../../store/actions/CartActions/AddToCardAction"
import Slider from 'react-slick';

const RelatedProducts = ({ product }) => {
    const { CartIds } = useSelector(state => state?.AllCartDetails)
    const { CartLoading } = useSelector(state => state?.AddToCart)
    const Dispatch = useDispatch()

    const productsToShow = product?.related_products?.length > 0 ? product?.related_products : [];
    const count = productsToShow.length
    const isFew = count > 0 && count < 4 // desktop rule

    const sliderSettings = {
        infinite: count > 4,
        speed: 200,
        slidesToShow: isFew ? count : Math.min(4, Math.max(1, count)),
        slidesToScroll: 1,
        rows: 1,
        autoplay: count > 1,
        autoplaySpeed: 2000,
        pauseOnHover: true,
        cssEase: 'linear',
        arrows: true,
        dots: false,
        draggable: true,
        swipeToSlide: true,
        rtl: true,
        centerMode: false,
        variableWidth: isFew, // key for adjacent alignment
        adaptiveHeight: true,
        
        responsive: [
            {
                breakpoint: 1280,
                settings: {
                    slidesToShow: Math.min(4, count),
                    infinite: count > 4,
                    centerMode: false,
                    arrows: true
                }
            },
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: Math.min(3, count),
                    infinite: count > 3,
                    centerMode: false,
                    arrows: true
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: Math.min(2, count),
                    infinite: count > 2,
                    centerMode: count > 2,
                    centerPadding: count > 2 ? '20px' : '0px',
                    variableWidth: false,
                    arrows: true
                }
            },
            {
                breakpoint: 480,
                settings: {
                    slidesToShow: 1,
                    infinite: count > 1,
                    centerMode: count > 1,
                    centerPadding: count > 1 ? '0px' : '0px',
                    variableWidth: false,
                    arrows: true
                }
            }
        ]
    };

    return (
        <div className="related-products-root container-fluid py-md-2" >
            <Slider
                {...sliderSettings}
                className={`related-slider ${isFew ? "few-products" : "many-products"}`}
            >
                {productsToShow.map((relatedProduct) => (
                    <div key={relatedProduct.id} className="slide-item">
                        <ProductCard
                            IsCartAdded={CartIds?.includes(relatedProduct.id)}
                            image={
                                relatedProduct?.first_image
                                    ? `${BASE_URL}/${relatedProduct?.first_image}`
                                    : null
                            }
                            title={relatedProduct?.name}
                            price={relatedProduct?.mrp}
                            originalPrice={relatedProduct?.sale_price}
                            customStyle={{ width: "100%",maxWidth:"320px" }}
                            loading={CartLoading}
                            subTitle={relatedProduct?.style}
                            rating={4}
                            onAddToCart={() => {
                                let payload = {
                                    product_id: relatedProduct.id,
                                    quantity: 1,
                                    device_id: initializeDeviceId(),
                                }
                                Dispatch(AddTOCardApiCall(payload))
                            }}
                        />
                    </div>
                ))}
            </Slider>

            <style jsx>{`
        /* Slick track must use flex */
        .related-slider .slick-track {
          display: flex !important;
          align-items: stretch;
        }

        /* Slide wrapper */
        .slide-item {
          padding-left: 4px;
          padding-right: 4px;
          display: flex;
        }

        /* Prevent shrinking */
        .related-slider .slick-slide {
          display: flex !important;
          flex: 0 0 auto !important;
        }

        /* Desktop only */
        @media (min-width: 1025px) {
          /* <4 products → left align */
          .related-slider .few-products .slick-track {
            justify-content: flex-start !important;
          }

          /* let them keep natural width */
          .related-slider .few-products .slick-slide {
            width: auto !important;
          }

          /* ≥4 products → spread evenly */
          .related-slider .many-products .slick-track {
            justify-content: space-between !important;
          }
        }
      `}</style>
        </div>
    )
}

export default RelatedProducts
