"use client";
import ProductCard from '../Card/ProductCard';
import Slider from 'react-slick';
import defaultImg from "../../public/default.jpg";
import { BASE_URL } from '@/constant';
import { useDispatch, useSelector } from 'react-redux';
import { useMemo } from 'react';
import { initializeDeviceId } from '@/utilities/DeviceId';
import { AddTOCardApiCall } from '../../store/actions/CartActions/AddToCardAction';

// Default product data with no duplicates
const DEFAULT_PRODUCTS = [
  {
    id: 1,
    image: "/images/bangles.jpg",
    title: "Elegant Gold Bangles",
    price: 340.00,
    originalPrice: 850.00,
    rating: 4.5
  },
  {
    id: 2,
    image: "/images/earrings.jpg",
    title: "Silver Hoop Earrings",
    price: 120.00,
    originalPrice: 300.00,
    rating: 4.0
  },
  {
    id: 3,
    image: "/images/necklace.jpg",
    title: "Diamond Necklace",
    price: 950.00,
    originalPrice: 1500.00,
    rating: 5.0
  },
  {
    id: 4,
    image: "/images/ring.jpg",
    title: "Platinum Ring",
    price: 670.00,
    originalPrice: 920.00,
    rating: 4.2
  },
  {
    id: 5,
    image: "/images/bracelet.jpg",
    title: "Crystal Bracelet",
    price: 210.00,
    originalPrice: 400.00,
    rating: 3.8
  },
  {
    id: 6,
    image: "/images/watch.jpg",
    title: "Luxury Watch",
    price: 450.00,
    originalPrice: 600.00,
    rating: 4.7
  },
  {
    id: 7,
    image: "/images/pendant.jpg",
    title: "Gold Pendant",
    price: 320.00,
    originalPrice: 500.00,
    rating: 4.3
  },
  {
    id: 8,
    image: "/images/anklet.jpg",
    title: "Silver Anklet",
    price: 180.00,
    originalPrice: 250.00,
    rating: 4.1
  }
];

const CollectionSlider = ({
  heading,
  bg_color,
  isViewAll = false,
  data = [],
  onViewAll,
  autoplaySpeed = 3000, // Default speed, can be customized per instance
  isDirection = false
}) => {
  const { CartIds } = useSelector(state => state?.AllCartDetails);
  const { CartResponse, CartLoading, CartError } = useSelector(state => state?.AddToCart)
  const Dispatch = useDispatch()

  // Use provided data or fallback to default products
  const productsToShow = data?.length > 0 ? data : [];
  const count = productsToShow.length
  const isFew = count > 0 && count < 4 // desktop rule
  const sliderSettings = {
    infinite: productsToShow.length > 4,
    speed: 200,
    slidesToShow: isFew ? count : Math.min(4, Math.max(1, count)),
    slidesToScroll: 1,
    rows: 1,
    autoplay: productsToShow.length > 1,
    autoplaySpeed,
    pauseOnHover: true,
    cssEase: "linear",
    arrows: true,
    dots: false,
    draggable: true,
    swipeToSlide: true,
    variableWidth: isFew, // key for adjacent alignment
    rtl: isDirection,
    responsive: [
      // Extra Large Screens (1920px+)
      {
        breakpoint: 1920,
        settings: {
          slidesToShow: Math.min(4, productsToShow.length),
          infinite: productsToShow.length > 4,
          centerMode: false,
          arrows: true,
        },
      },
      // Large Screens (1440px+)
      {
        breakpoint: 1440,
        settings: {
          slidesToShow: Math.min(4, productsToShow.length),
          infinite: productsToShow.length > 4,
          centerMode: false,
          arrows: true,
        },
      },
      // Desktops (1280px+)
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: Math.min(4, productsToShow.length),
          infinite: productsToShow.length > 4,
          centerMode: false,
          arrows: true,
        },
      },
      // Laptops & Small Desktops (1024px+)
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: Math.min(3, productsToShow.length),
          infinite: productsToShow.length > 3,
          centerMode: false, // keep false to avoid overlap on laptops
          arrows: true,
        },
      },
      // Tablets
      {
        breakpoint: 768,
        settings: {
          slidesToShow: Math.min(2, productsToShow.length),
          infinite: productsToShow.length > 2,
          centerMode: true,
          centerPadding: "20px",
          arrows: true,
        },
      },
      // Mobile Landscape / Small Phones
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          infinite: productsToShow.length > 1,
          centerMode: true,
          centerPadding: "15px",
          arrows: true,
        },
      },
      // Very Small Devices (320px and below)
      {
        breakpoint: 320,
        settings: {
          slidesToShow: 1,
          infinite: productsToShow.length > 1,
          centerMode: true,
          centerPadding: "10px",
          arrows: true,
        },
      },
    ],
  };



  // Helper function to get image URL
  const getImageUrl = (product) => {
    if (product?.first_image) {
      return `${BASE_URL}/${product.first_image}`;
    }
    return defaultImg.src;
  };

  return (
    <div className='collection-slider-container' style={{ background: bg_color }}>
      <div className='container-fluid py-2 px-md-4 px-0 pb-2'>
        <div className='d-flex justify-content-between align-items-center mb-1 mt-3'>
          <h2 className='mb-0 ms-3 collection-heading'>{heading}</h2>
          {isViewAll && (
            <button
              className='view-all-btn'
              onClick={onViewAll}
            >
              VIEW ALL
            </button>
          )}
        </div>
          <div className={`slider-wrapper `}>
            <Slider {...sliderSettings} className={`related-slider ${isFew ? "few-products" : "many-products"}`}>
              {productsToShow.map((product) => (
                <div key={product.id} className="px-1 px-md-2 mb-2">
                  <ProductCard
                    IsCartAdded={CartIds?.includes(product?.id)}
                    image={getImageUrl(product)}
                    title={product?.name || product?.title}
                    customStyle={{
                      width: "auto",
                      maxWidth: "320px",

                      maxHeight: "400px"
                    }}
                    subTitle={product?.style}
                    price={product?.mrp}
                    originalPrice={product?.sale_price}
                    rating={product?.rating}
                    loading={CartLoading}
                    onAddToCart={() => {
                      data.length > 0 &&
                        Dispatch(AddTOCardApiCall({
                          product_id: product?.id,
                          quantity: 1,
                          device_id: initializeDeviceId()
                        }))
                    }}
                  />
                </div>
              ))}
            </Slider>
        </div>

      </div>

      <style jsx>{`
                .collection-slider-container {
                    overflow: hidden;
                }
                
                .collection-heading {
                    margin-left: 4px;
                    color: #570101;
                    font-size: 1.5rem;
                }
                
                .view-all-btn {
                    color: #570101;
                    background: none;
                    border: none;
                    cursor: pointer;
                    font-weight: 700;
                    font-size: 1rem;
                    padding: 0.5rem 1rem;
                    transition: all 0.3s ease;
                }
                
                .view-all-btn:hover {
                    opacity: 0.8;
                    transform: translateY(-1px);
                }
                
                .slider-wrapper {
                    padding: 0 0.5rem;
                }
                
                @media (max-width: 768px) {
                    .collection-heading {
                        font-size: 1.3rem;
                    }
                    
                    .view-all-btn {
                        font-size: 0.9rem;
                        padding: 0.3rem 0.8rem;
                    }

                    /* Center slides on mobile */
                    .slick-slide {
                        display: flex;
                        justify-content: center;
                    }
                }
                
                @media (max-width: 480px) {
                    .collection-heading {
                        font-size: 1.2rem;
                    }
                    
                    .slider-wrapper {
                        padding: 0;
                    }

                    /* Ensure centered slides take full width */
                    .slick-slide > div {
                        width: 100%;
                    }
                }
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
          .related-slider.few-products .slick-track {
            justify-content: flex-start !important;
          }

          /* let them keep natural width */
          .related-slider.few-products .slick-slide {
            width: auto !important;
          }

          /* ≥4 products → spread evenly */
          .related-slider.many-products .slick-track {
            justify-content: space-between !important;
          }
        }
            `}</style>
    </div >
  );
};

export default CollectionSlider;