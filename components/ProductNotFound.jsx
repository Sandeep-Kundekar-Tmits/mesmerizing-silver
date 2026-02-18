import Link from 'next/link';
import React from 'react';
import { Container, Row, Col, Card, CardBody, CardTitle, CardText, Button } from 'reactstrap';
const ProductNotFound = ({ category, subCategory }) => {
  return (
    <Container fluid className="my-5">
      <Row className="justify-content-center">
        <Col md="8" lg="6">
          <Card className="text-center border-0">
            <CardBody className="p-5">
              <div className="mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="64"
                  height="64"
                  fill="#dc3545"
                  className="bi bi-exclamation-triangle"
                  viewBox="0 0 16 16"
                >
                  <path d="M7.938 2.016A.13.13 0 0 1 8.002 2a.13.13 0 0 1 .063.016.15.15 0 0 1 .054.057l6.857 11.667c.036.06.035.124.002.183a.2.2 0 0 1-.054.06.1.1 0 0 1-.066.017H1.146a.1.1 0 0 1-.066-.017.2.2 0 0 1-.054-.06.18.18 0 0 1 .002-.183L7.884 2.073a.15.15 0 0 1 .054-.057m1.044-.45a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566z" />
                  <path d="M7.002 12a1 1 0 1 1 2 0 1 1 0 0 1-2 0zM7.1 5.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0z" />
                </svg>
              </div>

              <CardTitle tag="h4" className="mb-3">
                Product Not Found
              </CardTitle>

              <CardText className="text-muted mb-4">
                We couldn't find any products in the "{category}" category. {subCategory && `and "${subCategory}" subCategory`}
                <br />
                Please check back later or browse other categories.
              </CardText>

              <div className="d-flex justify-content-center gap-3">
                <Link color="outline-secondary" type='button' style={{ listStyle: "none" }} href="/">
                  Return Home
                </Link>
              </div>
            </CardBody>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductNotFound;