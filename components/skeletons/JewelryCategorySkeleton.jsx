import React from "react";
import { Container, Row, Col } from "reactstrap";

const JewelryCategorySkeleton = () => {
  return (
    <Container className="py-4">
      <Row>
        <Col md={12}>
          <div className="skeleton-loader skeleton-text mb-4" style={{ width: '30%', height: '30px' }}></div>
        </Col>
      </Row>
      
      <Row className="gy-4">
        {/* Best Anklets */}
        <Col xs={12} sm={6} md={4} lg={3}>
          <div className="skeleton-loader skeleton-card" style={{ height: '200px' }}></div>
          <div className="skeleton-loader skeleton-text mt-2" style={{ width: '80%' }}></div>
        </Col>
        
        {/* Bangles Collection */}
        <Col xs={12} sm={6} md={4} lg={3}>
          <div className="skeleton-loader skeleton-card" style={{ height: '200px' }}></div>
          <div className="skeleton-loader skeleton-text mt-2" style={{ width: '80%' }}></div>
        </Col>
        
        {/* Dual Tone Collection */}
        <Col xs={12} sm={6} md={4} lg={3}>
          <div className="skeleton-loader skeleton-card" style={{ height: '200px' }}></div>
          <div className="skeleton-loader skeleton-text mt-2" style={{ width: '80%' }}></div>
        </Col>
        
        {/* Silver Pendant */}
        <Col xs={12} sm={6} md={4} lg={3}>
          <div className="skeleton-loader skeleton-card" style={{ height: '200px' }}></div>
          <div className="skeleton-loader skeleton-text mt-2" style={{ width: '80%' }}></div>
        </Col>
        
        {/* Best Earrings */}
        <Col xs={12} sm={6} md={4} lg={3}>
          <div className="skeleton-loader skeleton-card" style={{ height: '200px' }}></div>
          <div className="skeleton-loader skeleton-text mt-2" style={{ width: '80%' }}></div>
        </Col>
      </Row>
    </Container>
  );
};

export default JewelryCategorySkeleton;