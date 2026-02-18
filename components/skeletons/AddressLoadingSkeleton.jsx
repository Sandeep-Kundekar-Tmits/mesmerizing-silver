import React from "react";
import { Card, CardBody } from "reactstrap";

const AddressLoadingSkeleton = () => {
  return (
    <Card className="mb-4">
      <CardBody>
        <h5 className="skeleton-loader skeleton-text" style={{ height: '30px', marginBottom: '20px', width: '60%' }}></h5>
        
        {/* Name */}
        <div className="skeleton-loader skeleton-text" style={{ height: '20px', marginBottom: '15px', width: '50%' }}></div>
        
        {/* Phone */}
        <div className="skeleton-loader skeleton-text" style={{ height: '20px', marginBottom: '15px', width: '70%' }}></div>
        
        {/* Address */}
        <div className="skeleton-loader skeleton-text" style={{ height: '20px', marginBottom: '5px', width: '90%' }}></div>
        <div className="skeleton-loader skeleton-text" style={{ height: '20px', marginBottom: '5px', width: '85%' }}></div>
        <div className="skeleton-loader skeleton-text" style={{ height: '20px', marginBottom: '15px', width: '80%' }}></div>
        
        {/* Country */}
        <div className="skeleton-loader skeleton-text" style={{ height: '20px', marginBottom: '25px', width: '40%' }}></div>
        
        {/* Divider */}
        <div className="skeleton-loader skeleton-text" style={{ height: '1px', marginBottom: '25px', width: '100%' }}></div>
        
        {/* Buttons */}
        <div className="d-flex justify-content-between">
          <div className="skeleton-loader skeleton-text" style={{ height: '30px', width: '40%' }}></div>
          <div className="skeleton-loader skeleton-text" style={{ height: '30px', width: '25%' }}></div>
          <div className="skeleton-loader skeleton-text" style={{ height: '30px', width: '25%' }}></div>
        </div>
      </CardBody>
    </Card>
  );
};

export default AddressLoadingSkeleton;