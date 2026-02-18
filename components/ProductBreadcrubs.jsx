import React from "react";
import { Container, Row, Col } from "reactstrap";
import Link from 'next/link';
import PropTypes from 'prop-types';

const ProductBreadcrumbs = ({ title, parent, subTitle, productCount, totalProducts }) => {
    const displayedCount = Math.min(totalProducts, productCount);

    return (
        <div className="breadcrumb-section pt-0 pb-0 pt-sm-2 pb-sm-1 bg-light">
            <Container fluid className="px-2 px-sm-3">
                <Row className="d-flex align-items-center">
                    {/* Breadcrumb Navigation - Always on top on mobile */}
                    <Col xs={12} md={6} className="order-1 order-md-1 mb-2 mb-md-0">
                        <nav aria-label="breadcrumb">
                            <ol className="breadcrumb m-0 small d-flex flex-wrap justify-content-start justify-content-md-start align-items-center">
                                <li className="breadcrumb-item">
                                    <Link href="/" className="text-decoration-none text-muted">
                                        {parent}
                                    </Link>
                                </li>
                                <li className={`breadcrumb-item ${!subTitle ? 'active' : ''}`}>
                                    <Link
                                        href={`/collections/${title.toLowerCase().split(" ").join("-")}`}
                                        className={`text-decoration-none ${!subTitle ? 'text-danger fw-medium' : 'text-muted'}`}
                                    >
                                        {title.length > 15 ? `${title.substring(0, 15)}...` : title}
                                    </Link>
                                </li>
                                {subTitle && (
                                    <li className="breadcrumb-item active">
                                        <Link
                                            href={`/collections/${subTitle.toLowerCase().split(" ").join("-")}`}
                                            className="text-decoration-none text-danger fw-medium"
                                        >
                                            {subTitle.length > 15 ? `${subTitle.substring(0, 15)}...` : subTitle}
                                        </Link>
                                    </li>
                                )}
                            </ol>
                        </nav>
                    </Col>

                    {/* Product Count - Right aligned on desktop, below breadcrumbs on mobile */}
                    <Col xs={12} md={6} className="order-2 order-md-2 d-flex flex-wrap justify-content-start justify-content-md-end">
                        <div className="product-count text-muted text-center text-md-end ">
                            Showing <span className="fw-bold text-danger">1-{displayedCount}</span> of <span className="fw-bold">{productCount}</span> Products
                        </div>
                    </Col>
                </Row>
            </Container>
        </div>
    );
};

ProductBreadcrumbs.propTypes = {
    title: PropTypes.string.isRequired,
    parent: PropTypes.string.isRequired,
    subTitle: PropTypes.string,
    productCount: PropTypes.number.isRequired,
    totalProducts: PropTypes.number
};

export default ProductBreadcrumbs;