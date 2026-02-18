"use client";
import React, { Fragment } from "react";
import Slider from "react-slick";
import { Container } from "reactstrap";
import Image from "next/image";
import { BASE_URL } from "@/constant";
import Link from "next/link";

// Slider settings
export const Slider6 = {
  dots: false,
  infinite: true,
  speed: 300,
  autoplay: true,
  slidesToShow: 5,
  slidesToScroll: 1,
  rows: 1,
  centerMode: true,         // Enables centering
  centerPadding: "0px",     // Removes side padding (adjust as needed, e.g., "20px")
  rtl: true,
  responsive: [
    {
      breakpoint: 1200,
      settings: {
        slidesToShow: 4,
        centerMode: true,
        centerPadding: "0px"
      }
    },
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 3,
        centerMode: true,
        centerPadding: "0px"
      }
    },
    {
      breakpoint: 576,
      settings: {
        slidesToShow: 2,
        centerMode: true,
        centerPadding: "20px" // small padding for mobile to show partial next slide
      }
    },
    {
      breakpoint: 400,
      settings: {
        slidesToShow: 1,
        centerMode: true,
        centerPadding: "30px"
      }
    }
  ]
};

const MasterCategory = ({ img, title, link }) => {
    return (
        <div className="category-block ">
            <Link href={`/collections/${link}`}>
                <div className="category-image svg-image">
                    <img
                        alt={`${title} category`}
                        src={`${BASE_URL}/${img}`}
                        width={60}
                        height={60}
                        loading="lazy"

                    />
                </div>
            </Link>
            <div className="category-details ">
                <Link href={`/collections/${link}`} className="Catagory-title-hover " style={{ whiteSpace: 'nowrap' }}>
                    <h5 className="border p-1  rounded-5  " style={{ minWidth: "150px" }}>
                        {title}
                    </h5>
                </Link>
            </div>
        </div>
    );
};

const Category = ({ categories = [] }) => {
    return (
        <Fragment>
            <Container fluid className="bg-white p-0 m-auto">
                <section className="section-b-space border-section border-top-0 border-bottom-0 m-auto">
                    <Slider {...Slider6} className="slide-6 no-arrow pt-0 mb-0 pb-0 mt-0 m-auto">
                        {categories.map((category) => (
                            <MasterCategory
                                key={category.id}
                                img={category.img_icon}
                                link={category.slug}
                                title={category.name}
                            />
                        ))}
                    </Slider>
                </section>
            </Container>
        </Fragment>
    );
};

export default Category;