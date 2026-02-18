import React from "react";
import { Container, Row, Col } from "reactstrap";
import Link from 'next/link';

const Breadcrumbs = ({ title, parent, subTitle }) => {
    return (
        <div className="breadcrumb-section py-0 pt-0 " style={{ backgroundColor: '#f8f9fa' }}>
            <Container fluid className="px-0 px-sm-2">
                <Row className="align-items-center g-0">
                    <Col className="d-flex justify-content-start">
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb m-0" style={{ 
                                fontSize: '0.8125rem', 
                                padding: '0.15rem 0'
                            }}>
                                <li className="breadcrumb-item px-1">
                                    <Link href="/" className="text-decoration-none text-muted">{parent}</Link>
                                </li>
                                <li className="breadcrumb-item px-1 text-muted" aria-current="page">
                                    {title}
                                </li>
                                {subTitle && (
                                    <li className="breadcrumb-item active px-1 fw-medium" aria-current="page">
                                        {subTitle}
                                    </li>
                                )}
                            </ol>
                        </nav>
                    </Col>
                </Row>
            </Container>
        </div>
    )
}

export default Breadcrumbs;