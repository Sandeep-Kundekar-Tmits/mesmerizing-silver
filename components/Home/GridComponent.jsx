"use client";
import { BASE_URL } from "@/constant";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Container, Row, Col, Card } from "reactstrap";
import defaultImg from "../../public/default.jpg";
import defaultSliderImg from "../../public/home/slider-default.jpg";

const GridComponent = ({ banners = [] }) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (!banners.length) return;

    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // set initial value
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [banners]);

  if (!banners.length) return null;

  const getPathFromUrl = (url) => {
    try {
      const parsedUrl = new URL(url);
      return parsedUrl.pathname;
    } catch {
      return url;
    }
  };

  const imageContainerStyle = {
    height: "auto",
    overflow: "hidden",
    position: "relative",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#fff",
    
  };

  const imageStyle = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    transition: "transform 0.3s ease",
  };

  const getImageUrl = (banner) => {
    if (isMobile && banner.mobile_image) {
      return `${BASE_URL}${banner.mobile_image}`;
    }
    return banner.image ? `${BASE_URL}${banner.image}` : defaultImg.src;
  };

  const getGridLayout = () => {
    switch (banners.length) {
      case 1:
        return (
          <Row className="g-3">
            <Col xs={12}>
              <Card className="h-100 card-hover-zoom">
                <Link href={getPathFromUrl(banners[0].link)} passHref>
                  <div style={imageContainerStyle}>
                    <img
                      src={getImageUrl(banners[0]) || defaultSliderImg.src}
                      alt={banners[0].title}
                      style={imageStyle}
                      loading="lazy"
                    />
                  </div>
                </Link>
              </Card>
            </Col>
          </Row>
        );
      case 2:
        return (
          <Row className="g-3">
            {banners.map((banner) => (
              <Col xs={12} md={6} key={banner.id}>
                <Card className="h-100 card-hover-zoom">
                  <Link href={getPathFromUrl(banner.link)} passHref>
                    <div style={imageContainerStyle}>
                      <img
                        src={getImageUrl(banner)}
                        alt={banner.title}
                        style={imageStyle}
                        loading="lazy"
                      />
                    </div>
                  </Link>
                </Card>
              </Col>
            ))}
          </Row>
        );
      case 3:
        return (
          <Row className="g-3">
            {banners.map((banner) => (
              <Col xs={12} md={4} key={banner.id}>
                <Card className="h-100 card-hover-zoom">
                  <Link href={getPathFromUrl(banner.link)} passHref>
                    <div style={imageContainerStyle}>
                      <img
                        src={getImageUrl(banner)}
                        alt={banner.title}
                        style={imageStyle}
                        loading="lazy"
                      />
                    </div>
                  </Link>
                </Card>
              </Col>
            ))}
          </Row>
        );
      case 4:
        return (
          <>
            <Row className="g-3">
              {banners.slice(0, 3).map((banner) => (
                <Col xs={12} md={4} key={banner.id}>
                  <Card className="h-100 card-hover-zoom">
                    <Link href={getPathFromUrl(banner.link)} passHref>
                      <div style={imageContainerStyle}>
                        <img
                          src={getImageUrl(banner)}
                          alt={banner.title}
                          style={imageStyle}
                          loading="lazy"
                        />
                      </div>
                    </Link>
                  </Card>
                </Col>
              ))}
            </Row>
            <Row className="g-3 mt-1">
              <Col xs={12}>
                <Card className="h-100 card-hover-zoom">
                  <Link href={getPathFromUrl(banners[3].link)} passHref>
                    <div style={imageContainerStyle}>
                      <img
                        src={getImageUrl(banners[3])}
                        alt={banners[3].title}
                        style={imageStyle}
                        loading="lazy"
                      />
                    </div>
                  </Link>
                </Card>
              </Col>
            </Row>
          </>
        );
      default:
        return (
          <>
            <Row className="g-3">
              {banners.slice(0, 3).map((banner) => (
                <Col xs={12} md={4} key={banner.id}>
                  <Card className="h-100 card-hover-zoom">
                    <Link href={getPathFromUrl(banner.link)} passHref>
                      <div style={imageContainerStyle}>
                        <img
                          src={getImageUrl(banner)}
                          alt={banner.title}
                          style={imageStyle}
                          loading="lazy"
                        />
                      </div>
                    </Link>
                  </Card>
                </Col>
              ))}
            </Row>
            <Row className="g-3 mt-1">
              {banners.slice(3, 5).map((banner) => (
                <Col xs={12} md={6} key={banner.id}>
                  <Card className="h-100 card-hover-zoom">
                    <Link href={getPathFromUrl(banner.link)} passHref>
                      <div style={imageContainerStyle}>
                        <img
                          src={getImageUrl(banner)}
                          alt={banner.title}
                          style={imageStyle}
                          loading="lazy"
                        />
                      </div>
                    </Link>
                  </Card>
                </Col>
              ))}
            </Row>
            {banners.length > 5 && (
              <Row className="g-3 mt-1">
                {banners.slice(5).map((banner) => (
                  <Col xs={12} md={4} key={banner.id}>
                    <Card className="h-100 card-hover-zoom">
                      <Link href={getPathFromUrl(banner.link)} passHref>
                        <div style={imageContainerStyle}>
                          <img
                            src={getImageUrl(banner)}
                            alt={banner.title}
                            style={imageStyle}
                            loading="lazy"
                          />
                        </div>
                      </Link>
                    </Card>
                  </Col>
                ))}
              </Row>
            )}
          </>
        );
    }
  };

  return (
    <div className="bg-white mt-4">
      <Container fluid>{getGridLayout()}</Container>
    </div>
  );
};

export default GridComponent;
