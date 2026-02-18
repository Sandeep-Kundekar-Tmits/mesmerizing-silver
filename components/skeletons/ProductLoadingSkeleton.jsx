import React from "react";
import { Container, Row, Col } from "reactstrap";

const ProductLoadingSkeleton = () => {
  return (
    <Container className="py-4">
      {/* Product Title */}
      <div className="skeleton-loader skeleton-text mb-4" style={{ width: "30%", height: "32px" }}></div>
      
      {/* SKILL and Collection */}
      <div className="skeleton-loader skeleton-text mb-3" style={{ width: "60%", height: "20px" }}></div>
      
      {/* Prices */}
      <Row className="mb-4">
        <Col xs={4}>
          <div className="skeleton-loader skeleton-text" style={{ width: "80%", height: "24px" }}></div>
        </Col>
        <Col xs={4}>
          <div className="skeleton-loader skeleton-text" style={{ width: "80%", height: "24px" }}></div>
        </Col>
        <Col xs={4}>
          <div className="skeleton-loader skeleton-text" style={{ width: "80%", height: "24px" }}></div>
        </Col>
      </Row>
      
      {/* Highlights Section */}
      <div className="mb-4">
        <div className="skeleton-loader skeleton-text mb-2" style={{ width: "20%", height: "20px" }}></div>
        <div className="skeleton-loader skeleton-text" style={{ width: "70%", height: "16px" }}></div>
      </div>
      
      {/* Quantity */}
      <div className="skeleton-loader skeleton-text mb-3" style={{ width: "15%", height: "20px" }}></div>
      
      {/* Buttons */}
      <Row className="mb-5">
        <Col xs={6} md={3} className="mb-2">
          <div className="skeleton-loader" style={{ height: "40px", borderRadius: "4px" }}></div>
        </Col>
        <Col xs={6} md={3} className="mb-2">
          <div className="skeleton-loader" style={{ height: "40px", borderRadius: "4px" }}></div>
        </Col>
      </Row>
      
      <hr className="mb-4" />
      
      {/* Product Details */}
      <div className="mb-3">
        <div className="skeleton-loader skeleton-text mb-3" style={{ width: "25%", height: "24px" }}></div>
        
        {[...Array(6)].map((_, i) => (
          <div key={i} className="mb-2">
            <div className="skeleton-loader skeleton-text" style={{ width: i === 4 ? "90%" : "50%", height: "16px" }}></div>
          </div>
        ))}
      </div>
    </Container>
  );
};

export default ProductLoadingSkeleton;