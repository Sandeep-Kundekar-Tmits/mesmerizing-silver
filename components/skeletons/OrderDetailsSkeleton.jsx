import React from "react";
import { Container, Row, Col, Card } from "reactstrap";

const OrderDetailsSkeleton = () => {
  return (
    <Container className="py-4">
      {/* Order Header */}
      <Row className="mb-4">
        <Col>
          <div className="skeleton-loader skeleton-text" style={{ width: '40%', height: '30px' }}></div>
          <div className="skeleton-loader skeleton-text mt-2" style={{ width: '20%' }}></div>
          <div className="skeleton-loader skeleton-text mt-2" style={{ width: '25%' }}></div>
        </Col>
      </Row>

      {/* Delivery Address and Order Total */}
      <Row className="mb-4">
        <Col md={6}>
          <div className="skeleton-loader skeleton-text" style={{ width: '30%', height: '20px' }}></div>
          <div className="skeleton-loader skeleton-text mt-2" style={{ width: '80%' }}></div>
          <div className="skeleton-loader skeleton-text mt-1" style={{ width: '70%' }}></div>
          <div className="skeleton-loader skeleton-text mt-1" style={{ width: '60%' }}></div>
        </Col>
        <Col md={6}>
          <div className="skeleton-loader skeleton-text" style={{ width: '25%', height: '20px' }}></div>
          <div className="skeleton-loader skeleton-text mt-2" style={{ width: '40%', height: '30px' }}></div>
        </Col>
      </Row>

      {/* Product Card */}
      <Card className="p-3 mb-4">
        <div className="skeleton-loader skeleton-text" style={{ width: '30%', height: '25px' }}></div>
        <div className="skeleton-loader skeleton-text mt-2" style={{ width: '80%' }}></div>
        <div className="skeleton-loader skeleton-text mt-2" style={{ width: '20%' }}></div>
        
        <div className="d-flex justify-content-between align-items-center mt-3">
          <div className="skeleton-loader skeleton-text" style={{ width: '15%', height: '25px' }}></div>
          <div className="skeleton-loader skeleton-text" style={{ width: '10%', height: '25px' }}></div>
        </div>
      </Card>

      {/* Invoice Section */}
      <div className="mb-4">
        <div className="skeleton-loader skeleton-text" style={{ width: '15%', height: '25px' }}></div>
      </div>
      
      <Card className="p-3">
        <div className="skeleton-loader skeleton-text" style={{ width: '30%', height: '25px' }}></div>
        <div className="skeleton-loader skeleton-text mt-2" style={{ width: '20%', height: '20px' }}></div>
        <div className="skeleton-loader skeleton-text mt-2" style={{ width: '80%' }}></div>
        
        <div className="d-flex justify-content-between align-items-center mt-3">
          <div className="skeleton-loader skeleton-text" style={{ width: '15%', height: '25px' }}></div>
          <div className="skeleton-loader skeleton-text" style={{ width: '10%', height: '25px' }}></div>
        </div>
      </Card>
    </Container>
  );
};

export default OrderDetailsSkeleton;