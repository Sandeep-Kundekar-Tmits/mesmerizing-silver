import React from 'react';
import { Card, CardImg, CardBody, CardTitle, CardText, Row, Col } from 'reactstrap';

const ProductCardSkeleton = ({ count = 4 }) => {
    // Create array of skeleton cards based on count prop
    const skeletonCards = Array.from({ length: count }, (_, index) => (
        <Col key={index} md="6" lg="3" className="mb-4">
            <Card className="" style={{height:"350px"}}>
                {/* Image placeholder */}
                <CardImg
                    top
                    src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 200' width='300' height='200'%3E%3Crect width='100%' height='100%' fill='%23e9ecef'/%3E%3C/svg%3E"
                    alt="Loading..."
                    style={{ height: '200px', objectFit: 'cover' }}
                />
                <CardBody>
                    {/* Title placeholder */}
                    <CardTitle>
                        <div className="skeleton-line" style={{ width: '80%', height: '24px', marginBottom: '12px' }}></div>
                    </CardTitle>

                    {/* Description placeholder */}
                    <CardText>
                        <div className="skeleton-line" style={{ width: '100%', height: '16px', marginBottom: '8px' }}></div>
                        <div className="skeleton-line" style={{ width: '90%', height: '16px', marginBottom: '8px' }}></div>
                        <div className="skeleton-line" style={{ width: '60%', height: '16px', marginBottom: '16px' }}></div>
                    </CardText>

                    {/* Price and button placeholders */}
                    <div className="d-flex justify-content-between align-items-center">
                        <div className="skeleton-line" style={{ width: '40%', height: '24px' }}></div>
                        <div className="skeleton-line" style={{ width: '30%', height: '38px', borderRadius: '4px' }}></div>
                    </div>
                </CardBody>
            </Card>
        </Col>
    ));

    return (
        <Row>
            {skeletonCards}
        </Row>
    );
};

export default ProductCardSkeleton;