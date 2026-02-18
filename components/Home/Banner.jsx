"use client";
import React, { Fragment, useState, useEffect } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import Image from "next/image";
import DefaultImage from "../../public/home/slider-default.jpg";
import 'swiper/css';
import { BASE_URL } from "@/constant";
import { useRouter } from "next/navigation";

const Banner = ({ banners = [] }) => {
  const [isMobile, setIsMobile] = useState(false);
  const Navigate = useRouter()
  const getPathFromUrl = (url) => {
    try {
      const parsedUrl = new URL(url);
      return parsedUrl.pathname;
    } catch {
      return url;
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    // Set initial value
    handleResize();

    // Add event listener
    window.addEventListener('resize', handleResize);

    // Clean up
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (banners?.length === 0 || !banners) {
    return (
      <section className="p-0">
        <div style={{ height: "350px", position: "relative" }}>
          <Image
            src={DefaultImage}
            alt="Default banner"
            fill
            style={{ objectFit: "cover" }}
            className="w-100"
            priority
          />
        </div>
      </section>
    );
  }

  return (
    <Fragment>
      <section className="p-0">
        <Swiper
          className="mySwiper"
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          modules={[Autoplay]}
        >
          {banners?.map((banner, index) => (
            <SwiperSlide key={banner.id || index}>

              <div style={{ height: "100%", position: "relative",cursor:"pointer" }} onClick={() => {
                Navigate.push(getPathFromUrl(banner.link))
              }}>
                <img
                  src={`${BASE_URL}${isMobile
                    ? banner?.mobile_image || banner?.image || ''
                    : banner?.image || ''
                    }`}
                  alt={banner.title || 'Banner image'}
                  fill
                  style={{ objectFit: "cover" }}
                  className="w-100 h-100"
                  priority={index === 0}
                  onError={(e) => {
                    const target = e.target
                    target.src = isMobile ? '/default-banner-mobile.jpg' : '/default-banner.jpg';
                  }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>
    </Fragment>
  );
};

export default Banner;