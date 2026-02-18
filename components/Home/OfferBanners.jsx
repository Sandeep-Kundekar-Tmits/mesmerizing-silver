"use client"
import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import Image from "next/image";
import jewelleryBannerImg from "../../public/home/designer-collection.jpg";
import "swiper/css";
import { BASE_URL } from "@/constant";
import Link from "next/link";

const OfferBanners = ({ offerBanners = [] }) => {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        // Set initial value
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    if (!offerBanners || offerBanners.length === 0) {
        return (
            <div className="w-full bg-white">
                <Image
                    src={jewelleryBannerImg}
                    alt="Designer Jewellery Collection"
                    className="w-full h-auto object-cover"
                    priority
                    quality={85}
                    placeholder="blur"
                />
            </div>
        );
    }

    return (
        <div className="w-full bg-white">
            <Swiper
                className="offer-swiper"
                autoplay={{
                    delay: 3500,
                    disableOnInteraction: false,
                }}
                spaceBetween={8}
                slidesPerView={1}
                modules={[Autoplay]}
            >
                {offerBanners.map((banner, index) => {
                    const selectedImage = isMobile && banner.mobile_image
                        ? `${BASE_URL}${banner.mobile_image}`
                        : banner.image
                            ? `${BASE_URL}${banner.image}`
                            : jewelleryBannerImg.src;

                    return (
                        <SwiperSlide key={banner.id || index}>
                            <Link
                                href={banner.link ? new URL(banner.link).pathname : "/"}
                                className="block relative w-full h-auto"
                                style={{ display: 'block', position: 'relative', height: 'auto', width: '100%' }}
                            >
                                <img
                                    style={{ width: '100%', height: '100%' }}
                                    src={selectedImage}
                                    alt={banner.title || "Special Offer"}

                                    className="w-full h-auto object-cover rounded-md sm:rounded-none"
                                    loading={index === 0 ? "eager" : "lazy"}
                                    onError={(e) => {
                                        e.target.src = jewelleryBannerImg.src;
                                    }}
                                />
                            </Link>
                        </SwiperSlide>
                    );
                })}
            </Swiper>
        </div>
    );
};

export default OfferBanners;
