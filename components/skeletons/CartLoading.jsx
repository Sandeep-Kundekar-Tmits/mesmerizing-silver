import React from 'react';
import { Card, CardBody, CardTitle, CardText } from 'reactstrap';


const CartLoading = () => {
    return (
        <div>
            {[1, 2, 3, 4].map((_, index) => (
                <Card className="mb-3" key={index}>
                    <CardBody>
                        <div className="skeleton-loader skeleton-text" style={{ height: '30px', marginBottom: '10px', width: '80%' }}></div>
                        <div className="skeleton-loader skeleton-text" style={{ height: '20px', marginBottom: '10px', width: '60%' }}></div>
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                            <div className="skeleton-loader skeleton-text" style={{ width: '40px', height: '30px', marginRight: '10px' }}></div>
                            <div className="skeleton-loader skeleton-text" style={{ width: '50px', height: '30px', marginRight: '10px' }}></div>
                            <div className="skeleton-loader skeleton-text" style={{ width: '40px', height: '30px' }}></div>
                        </div>
                    </CardBody>
                </Card>
            ))}
        </div>
    );
};

export default CartLoading;