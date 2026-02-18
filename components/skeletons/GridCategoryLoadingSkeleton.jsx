import React from 'react';
import { Container, Row, Col } from 'reactstrap';

const GridCategoryLoadingSkeleton = () => {
  return (
    <Container className="skeleton-container">
      <Row>
        <Col md={12}>
          <div className="skeleton-header" style={{ height: '30px', width: '200px', marginBottom: '20px' }}></div>
        </Col>
      </Row>
      
      <Row>
        {[1, 2, 3, 4, 5].map((item) => (
          <Col key={item} md={12} className="mb-3">
            <div className="skeleton-loader skeleton-text" style={{ width: '80%' }}></div>
            <div className="skeleton-loader skeleton-subtext" style={{ width: '60%', height: '15px', marginTop: '5px' }}></div>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default GridCategoryLoadingSkeleton;