"use client"; // if using Next.js App Router
import React from 'react';
import { Container, Row, Col } from 'reactstrap';
import { FaPhoneAlt } from "react-icons/fa";
import { usePathname } from 'next/navigation';

const SubHeader = () => {

    return (
        <div style={{ backgroundColor: '#570101', color: '#fff' }}>
            <Container fluid className='m-auto'>
                <Row className="d-flex justify-content-start justify-content-lg-between">
                    <Col md={6}>
                            <h1 className='text-white fw-medium p-0 m-0 ' style={{ fontFamily: '"El Messiri", sans-serif',fontSize:"14px",textTransform:"inherit" }}>
                                Welcome To Our Mesmerizing Silver
                            </h1>
                    </Col>
                    <Col md={6} className="d-flex justify-content-start justify-content-lg-end">
                        <div>
                            <FaPhoneAlt style={{ marginRight: "12px", width: "11px", height: "11px", color: "orange" }} />
                            <span className='fw-medium' style={{ color: "#e3e4e6", fontFamily: "Montserrat, sans-serif" }}>
                                Call Us: 123 - 456 - 7890
                            </span>
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

export default SubHeader;
