"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Container,
  Row,
  Col,
  Collapse,
} from "reactstrap";
import { useMediaQuery } from 'react-responsive';
import { useGetApiCall } from "@/hooks/useGetApi";
import { GET_ALL_MENU } from "@/constant";
import Subscription from "./Subscription";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const Footer = () => {
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const [isOpen, setIsOpen] = useState(true);
  const [collapse, setCollapse] = useState(0);
  const [Menu, setMenu] = useState([]);

  // API call for menu
  const { apifunc: GetMenuList, data: MenuData } = useGetApiCall();

  useEffect(() => {
    GetMenuList(GET_ALL_MENU);
  }, []);

  useEffect(() => {
    if (MenuData) {
      setMenu(MenuData);
    }
  }, [MenuData]);

  useEffect(() => {
    if (isMobile) {
      setCollapse(0);
      setIsOpen(false);
    } else {
      setIsOpen(true);
    }
  }, [isMobile]);

  return (
  
      <footer className="footer-light bg-white">
        <Subscription />
        <section className="section-b-space py-4">
          <Container fluid={true}>
            <Row className="footer-theme partition-f">
              {/* About Section */}
              <Col lg="3" md="6">
                <div
                  className={`footer-title ${isOpen && collapse === 1 ? "active" : ""} footer-mobile-title`}
                >
                  <h4
                    onClick={() => {
                      setCollapse(1);
                      setIsOpen(!isOpen);
                    }}
                    className="d-flex justify-content-between align-items-center"
                  >
                    <span>about</span>
                    {isMobile && (
                      <span className="according">
                        {isOpen && collapse === 1 ? <FaChevronUp /> : <FaChevronDown />}
                      </span>
                    )}
                  </h4>
                </div>
                <Collapse isOpen={isMobile ? (collapse === 1 ? isOpen : false) : true}>
                  <div className="footer-contant">
                    <div className="footer-logo">
                      <Link href={"/"}>
                        <img
                          src={`/assets/images/icon/Mesmerizing-Silver-Final-Logo.png`}
                          alt=""
                          className="img-fluid"
                          style={{ width: "200px", height: "100px" }}
                        />
                      </Link>
                    </div>
                    <p className="mt-0" style={{ lineHeight: "1.5 !important" }}>
                      Elevate your style with Mesmerizing Silver.
                      Your destination for consulting plans silver jewellery.
                      Discover a captivating collection of handcrafted silver pieces...
                    </p>
                    <p className="mt-2">
                      Know more about <Link href="#" className="text-danger">Mesmerizing silver</Link>
                    </p>
                  </div>
                </Collapse>
              </Col>

              {/* Categories Section */}
              <Col>
                <div className="sub-title">
                  <div
                    className={`footer-title d-flex justify-content-between ${isOpen && collapse === 2 ? "active" : ""}`}
                  >
                    <h4
                      onClick={() => {
                        if (isMobile) {
                          setIsOpen(!isOpen);
                          setCollapse(2);
                        } else {
                          setIsOpen(true);
                        }
                      }}
                      className="mb-0 pb-0 d-flex align-items-center justify-content-between w-100"
                    >
                      <span>CATEGORIES</span>
                      {isMobile && (
                        <span className="ms-2">
                          {isOpen && collapse === 2 ? <FaChevronUp /> : <FaChevronDown />}
                        </span>
                      )}
                    </h4>
                  </div>
                  <Collapse isOpen={isMobile ? (collapse === 2 ? isOpen : false) : true}>
                    <div className="footer-contant mt-0 pt-0">
                      <ul>
                        {Menu.map((ele, index) => (
                          <li className="lh-1" key={index}>
                            <Link href={`/collections/${ele?.slug}`}>
                              {ele?.name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Collapse>
                </div>
              </Col>

              {/* Store Information Section */}
              <Col>
                <div className="sub-title">
                  <div
                    className={`footer-title d-flex justify-content-between ${isOpen && collapse === 4 ? "active" : ""}`}
                  >
                    <h4
                      onClick={() => {
                        if (isMobile) {
                          setIsOpen(!isOpen);
                          setCollapse(4);
                        } else {
                          setIsOpen(true);
                        }
                      }}
                      className="mb-0 pb-0 d-flex justify-content-between align-items-center w-100"
                    >
                      <span>store information</span>
                      {isMobile && (
                        <span className="according">
                          {isOpen && collapse === 4 ? <FaChevronUp /> : <FaChevronDown />}
                        </span>
                      )}
                    </h4>
                  </div>
                  <Collapse isOpen={isMobile ? (collapse === 4 ? isOpen : false) : true}>
                    <div className="footer-contant">
                      <ul className="contact-list">
                        <li>FAQ's</li>
                        <li>
                          <Link href="/contact">Contact Us</Link>
                        </li>
                        <li><a href="#">Home</a></li>
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Offers</a></li>
                      </ul>
                    </div>
                  </Collapse>
                </div>
              </Col>

              {/* Contact Us Section */}
              <Col>
                <div className="sub-title">
                  <div
                    className={`footer-title ${isOpen && collapse === 5 ? "active" : ""}`}
                  >
                    <h4
                      onClick={() => {
                        if (isMobile) {
                          setIsOpen(!isOpen);
                          setCollapse(5);
                        } else {
                          setIsOpen(true);
                        }
                      }}
                      className="mb-0 pb-0 d-flex justify-content-between align-items-center w-100"
                    >
                      <span>Contact Us</span>
                      {isMobile && (
                        <span className="according-">
                          {isOpen && collapse === 5 ? <FaChevronUp /> : <FaChevronDown />}
                        </span>
                      )}
                    </h4>
                  </div>
                  <Collapse isOpen={isMobile ? (collapse === 5 ? isOpen : false) : true}>
                    <div className="footer-contant">
                      <ul className="contact-list">
                        <li>
                          105, Shive Ganesh Apartments, Agarkar Road Shivaji Colony,
                          Tilakwadi Belagavi, Karnataka 590006
                        </li>
                        <li>
                          <a href="tel:123-456-7898" style={{ textDecoration: 'none', color: 'inherit' }}>
                            Call Us: 123-456-7898
                          </a>
                        </li>
                        <li>
                          <a href="mailto:care@mesmerizing.com" className="text-lowercase" style={{ textDecoration: 'none', color: 'inherit' }}>
                            Email Us: care@mesmerizing.com
                          </a>
                        </li>
                      </ul>
                    </div>
                  </Collapse>
                </div>
              </Col>
            </Row>
          </Container>
        </section>

        {/* Copyright Section */}
        <div style={{ backgroundColor: '#570101', color: '#fff' }}>
          <Container fluid>
            <Row className="d-flex justify-content-start justify-content-md-between align-items-center">
              <Col md={6}>
                <div>
                  <span className="text-white small fw-medium p-0 m-0" style={{ fontFamily: '"El Messiri", sans-serif' }}>
                    Copyright © {new Date().getFullYear()} Mesmerizing Silver, All rights reserved.
                  </span>
                </div>
              </Col>
              <Col md={6} className="d-flex justify-content-start justify-content-md-end">
                <div>
                  <span className="fw-medium small" style={{ color: "#e3e4e6", fontFamily: "Montserrat sans-serif" }}>
                    Developed by{" "}
                    <a
                      className="text-white text-decoration-none"
                      href="https://tmits.in/"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      tmits.in
                    </a>
                  </span>
                </div>
              </Col>
            </Row>
          </Container>
        </div>
      </footer>
  );
};

export default Footer;
