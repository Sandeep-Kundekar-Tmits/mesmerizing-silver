import React from "react";
import { Card, CardBody, ListGroup, ListGroupItem } from "reactstrap";

const FilterSkeleton = () => {
    return (
        <Card className="mb-4">
            <CardBody>
                <div className="mb-4">
                    <h6 className="mb-3">
                        <div className="skeleton-loader skeleton-text" style={{ width: '40%' }}></div>
                    </h6>
                    <div className="d-flex justify-content-between mb-2">
                        <div className="skeleton-loader skeleton-text" style={{ width: '30%' }}></div>
                        <div className="skeleton-loader skeleton-text" style={{ width: '30%' }}></div>
                    </div>
                    <div className="d-flex justify-content-between">
                        <div className="skeleton-loader skeleton-text" style={{ width: '30%' }}></div>
                        <div className="skeleton-loader skeleton-text" style={{ width: '30%' }}></div>
                    </div>
                </div>

                <ListGroup flush>
                    {["Styles", "Tags", "Weight (grams)", "Collections"].map((item, index) => (
                        <ListGroupItem key={index} className="border-0 px-0 py-3">
                            <h6 className="mb-3">
                                <div className="skeleton-loader skeleton-text" style={{ width: '40%' }}></div>
                            </h6>
                            <div className="skeleton-loader skeleton-text" style={{ width: '80%' }}></div>
                        </ListGroupItem>
                    ))}
                </ListGroup>
            </CardBody>
        </Card>
    );
};

export default FilterSkeleton;