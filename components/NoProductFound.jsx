// src/NoProductFound.js
import React from 'react';
import { Container, Row, Col } from 'reactstrap';
import Empty from "../public/empty-items.svg"
import Image from 'next/image';
const NoProductFound = () => {
  return (
    <Container fluid style={{ backgroundColor: '#f8f9fa', height: '50vh' }}>
      <Row className="justify-content-center align-items-center" style={{ height: '100%' }}>
        <Col className="text-center">
          <Image
            src={Empty} // Placeholder for illustration; replace with your image URL
            alt="No Product Found"
            style={{ Width: '150px', height: '150px' }}
          />
          <h3 className="mt-3 fw-bold text-black">No Product Found</h3>
          <p className="text-muted h4">
            Please check if you have misspelled something or try searching in another way.
          </p>
        </Col>
      </Row>
    </Container>
  );
};

export default NoProductFound;
