import React from 'react';
import { Row, Col, Form, Input, Label, FormGroup } from 'reactstrap';

const AddAddressForm = ({ formData, onInputChange }) => {
  return (
    <section className=" register-page p-4">
      <div className="theme-form">
        <Row className='g-3'>
            <Col md="6">
            <Label className="form-label" for="flat">Name</Label>
            <Input 
              type="text" 
              className="form-control" 
              id="name" 
              name="name"
              value={formData.name}
              onChange={onInputChange}
              placeholder="Name" 
              required 
            />
          </Col>
            <Col md="6">
            <Label className="form-label">Contact Number</Label>
            <Input 
              type="text" 
              className="form-control" 
              id="contactNumber" 
              name="contactNumber"
              value={formData.contactNumber}
              onChange={onInputChange}
              placeholder="Contact Number" 
              required 
            />
          </Col>

          <Col md="6">
            <Label className="form-label" for="flat">Flat / Plot</Label>
            <Input 
              type="text" 
              className="form-control" 
              id="flat" 
              name="flat"
              value={formData.flat}
              onChange={onInputChange}
              placeholder="Flat/Plot number" 
              required 
            />
          </Col>
          <Col md="6">
            <Label className="form-label" for="address">Address *</Label>
            <Input 
              type="text" 
              className="form-control" 
              id="address" 
              name="address"
              value={formData.address}
              onChange={onInputChange}
              placeholder="Full address" 
              required 
            />
          </Col>
          <Col md="6">
            <Label className="form-label" for="zipCode">Zip Code *</Label>
            <Input 
              type="number" 
              className="form-control" 
              id="zipCode" 
              name="zipCode"
              value={formData.zipCode}
              onChange={onInputChange}
              placeholder="Zip code" 
              required 
            />
          </Col>
          <Col md="6" className="select_input">
            <Label className="form-label" for="country">Country *</Label>
            <select 
              className="form-select py-2" 
              id="country"
              name="country"
              value={formData.country}
              onChange={onInputChange}
              required
            >
              <option value="India">India</option>
            </select>
          </Col>
          <Col md="6">
            <Label className="form-label" for="city">City *</Label>
            <Input 
              type="text" 
              className="form-control" 
              id="city" 
              name="city"
              value={formData.city}
              onChange={onInputChange}
              placeholder="City" 
              required 
            />
          </Col>
          <Col md="6">
            <Label className="form-label" for="state">Region/State *</Label>
            <Input 
              type="text" 
              className="form-control" 
              id="state" 
              name="state"
              value={formData.state}
              onChange={onInputChange}
              placeholder="Region/state" 
              required 
            />
          </Col>

         
        </Row>
      </div>
    </section>
  );
};

export default AddAddressForm;