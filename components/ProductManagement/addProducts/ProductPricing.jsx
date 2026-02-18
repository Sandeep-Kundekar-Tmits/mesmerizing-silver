import { Card, CardBody, CardHeader, Col, FormFeedback, FormGroup, Input, InputGroup, Label, Row } from "reactstrap"

const ProductPricing = ({ formData, handleDecimalChange, handleNumberChange, errors }) => {
    return (
        <Card className='mb-4 border-0 '>
            <CardHeader className='bg-light'>
                <h5 className='mb-0'>Pricing</h5>
            </CardHeader>
            <CardBody>
                <Row>
                    <Col md={4}>
                        <FormGroup>
                            <Label for="mrp" className='font-weight-bold'>MRP (₹) *</Label>
                            <InputGroup>
                                <div addonType="prepend">
                                    <span>₹</span>
                                </div>
                                <Input
                                    type="number"
                                    name="mrp"
                                    id="mrp"
                                    min="0"
                                    step="0.01"
                                    value={formData.mrp}
                                    onChange={handleDecimalChange}
                                    required
                                    placeholder="0.00"
                                    invalid={!!errors?.mrp}
                                />
                                <FormFeedback>{errors?.mrp}</FormFeedback>
                            </InputGroup>
                        </FormGroup>
                    </Col>
                    <Col md={4}>
                        <FormGroup>
                            <Label for="mrp_percent">MRP Percent (%)</Label>
                            <InputGroup>
                                <div addonType="prepend">
                                    <span>%</span>
                                </div>
                                <Input
                                    type="number"
                                    name="mrp_percent"
                                    id="mrp_percent"
                                    min="0"
                                    value={formData.mrp_percent}
                                    onChange={handleNumberChange}
                                    placeholder="0"
                                />
                            </InputGroup>
                        </FormGroup>
                    </Col>
                    <Col md={4}>
                        <FormGroup>
                            <Label for="mpr_discount">Discount (%)</Label>
                            <InputGroup>
                                <div addonType="prepend">
                                    <span>%</span>
                                </div>
                                <Input
                                    type="number"
                                    name="mpr_discount"
                                    id="mpr_discount"
                                    min="0"
                                    max="100"
                                    value={formData.mpr_discount}
                                    onChange={handleNumberChange}
                                    placeholder="0"
                                />
                            </InputGroup>
                        </FormGroup>
                    </Col>
                </Row>

                <Row className='mt-3'>
                    <Col md={6}>
                        <FormGroup>
                            <Label for="sale_price">Sale Price (₹)</Label>
                            <InputGroup>
                                <div addonType="prepend">
                                    <span>₹</span>
                                </div>
                                <Input
                                    type="number"
                                    name="sale_price"
                                    id="sale_price"
                                    min="0"
                                    step="0.01"
                                    value={formData.sale_price}
                                    onChange={handleDecimalChange}
                                    placeholder="0.00"
                                />
                            </InputGroup>
                        </FormGroup>
                    </Col>
                    <Col md={6}>
                        <FormGroup>
                            <Label for="deal_price">Deal Price (₹)</Label>
                            <InputGroup>
                                <div addonType="prepend">
                                    <span>₹</span>
                                </div>
                                <Input
                                    type="number"
                                    name="deal_price"
                                    id="deal_price"
                                    min="0"
                                    step="0.01"
                                    value={formData.deal_price}
                                    onChange={handleDecimalChange}
                                    placeholder="0.00"
                                />
                            </InputGroup>
                        </FormGroup>
                    </Col>
                </Row>
            </CardBody>
        </Card>
    )
}
export default ProductPricing