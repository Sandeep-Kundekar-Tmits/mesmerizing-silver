import React from "react";
import { Container, Card, CardBody } from "reactstrap";

const OrderSummarySkeleton = () => {
    return (
        <Container>
            <Card className="mb-4">
                <CardBody>
                    {/* Order Summary Title */}
                    <div className="skeleton-loader skeleton-text" style={{ height: '30px', marginBottom: '20px', width: '40%' }}></div>

                    {/* Items count */}
                    <div className="skeleton-loader skeleton-text" style={{ height: '20px', marginBottom: '20px', width: '20%' }}></div>

                    {/* Product items */}
                    {[1, 2, 3].map((item) => (
                        <div key={item} className="mb-4">
                            {/* Product name */}
                            <div className="skeleton-loader skeleton-text" style={{ height: '20px', marginBottom: '10px', width: '30%' }}></div>

                            {/* Product price */}
                            <div className="skeleton-loader skeleton-text" style={{ height: '25px', marginBottom: '5px', width: '20%' }}></div>

                            {/* Product details */}
                            <div className="skeleton-loader skeleton-text" style={{ height: '18px', marginBottom: '15px', width: '80%' }}></div>
                        </div>
                    ))}

                    {/* Subtotal */}
                    <div className="d-flex justify-content-between mb-2">
                        <div className="skeleton-loader skeleton-text" style={{ height: '20px', width: '30%' }}></div>
                        <div className="skeleton-loader skeleton-text" style={{ height: '20px', width: '20%' }}></div>
                    </div>

                    {/* Shipping */}
                    <div className="d-flex justify-content-between mb-2">
                        <div className="skeleton-loader skeleton-text" style={{ height: '20px', width: '20%' }}></div>
                        <div className="skeleton-loader skeleton-text" style={{ height: '20px', width: '10%' }}></div>
                    </div>

                    {/* Total */}
                    <div className="d-flex justify-content-between mb-4">
                        <div className="skeleton-loader skeleton-text" style={{ height: '25px', width: '15%' }}></div>
                        <div className="skeleton-loader skeleton-text" style={{ height: '25px', width: '20%' }}></div>
                    </div>

                    {/* Checkout button */}
                    <div className="skeleton-loader skeleton-text" style={{ height: '50px', marginBottom: '10px', width: '100%' }}></div>
                </CardBody>
            </Card>
        </Container>
    );
};

export default OrderSummarySkeleton;