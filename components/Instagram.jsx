"use client"
import Link from "next/link";
import React from "react";
import { IoLogoInstagram } from "react-icons/io5";
import Slider from "react-slick";
import { Row, Col, Media, Container } from "reactstrap";

var settings = {
  dots: false,
  infinite: true,
  speed: 300,
  slidesToShow: 7,
  slidesToScroll: 7,
  responsive: [
    {
      breakpoint: 1367,
      settings: {
        slidesToShow: 6,
        slidesToScroll: 6,
      },
    },
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 5,
        slidesToScroll: 5,
        infinite: true,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 4,
        slidesToScroll: 4,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 3,
      },
    },
  ],
};

const Instagram = ({ type = "fashion" }) => {

  let data = [
    {
      "__typename": "Instagram",
      "img": "/assets/images/insta/1.jpg"
    },
    {
      "__typename": "Instagram",
      "img": "/assets/images/insta/3.jpg"
    },
    {
      "__typename": "Instagram",
      "img": "/assets/images/insta/5.jpg"
    },
    {
      "__typename": "Instagram",
      "img": "/assets/images/insta/7.jpg"
    },
    {
      "__typename": "Instagram",
      "img": "/assets/images/insta/9.jpg"
    },
    {
      "__typename": "Instagram",
      "img": "/assets/images/insta/11.jpg"
    },
    {
      "__typename": "Instagram",
      "img": "/assets/images/insta/13.jpg"
    },
    {
      "__typename": "Instagram",
      "img": "/assets/images/insta/2.jpg"
    }
  ]
  return (
    <section className="instagram ratio_square bg-white pt-4 ">
      <Container className={`${type == "fashion" ? "p-0" : ""}`} fluid={true}>
        <Row>
          <Col className="pt-0">
            <h2 className="title-borderless mb-0 pb-0"># instagram</h2>
            <div className="slide-7 no-arrow slick-instagram pt-0 " style={{ lineHeight: 0 }}>
              <Slider {...settings}>
                {data &&
                  data.map((data, i) => (
                    <div key={i}>
                      <Link href={"#"}>
                        <div className="instagram-box">
                          <Media alt="" src={data.img} className="bg-img" style={{ width: "100%" }} />
                          <div className="overlay">
                            <IoLogoInstagram className="text-white" style={{ width: "60px", height: "60px" }} />
                          </div>
                        </div>
                      </Link>
                    </div>
                  ))}
              </Slider>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Instagram;
