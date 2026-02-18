import { Card, CardBody, CardHeader, Col, FormGroup, Input, InputGroup, Label, Row } from "reactstrap"

const ProductShipping = ({formData,handleDecimalChange,handleChange}) => {
    return (
        <Card className='mb-4 border-0 '>
            <CardHeader className='bg-light'>
                <h5 className='mb-0'>Shipping</h5>
            </CardHeader>
            <CardBody>
                <Row>
                    <Col md={6}>
                        <FormGroup>
                            <Label for="weight">Weight</Label>
                            <InputGroup>
                                <Input
                                    type="number"
                                    name="weight"
                                    id="weight"
                                    min="0"
                                    step="0.01"
                                    value={formData.weight || ''}
                                    onChange={handleDecimalChange}
                                    placeholder="0.00"
                                />
                                <div addonType="append">
                                    <Input
                                        type="select"
                                        name="weight_unit"
                                        value={formData.weight_unit}
                                        onChange={handleChange}
                                        className='custom-select'
                                    >
                                        <option value="g">g</option>
                                        <option value="kg">kg</option>
                                    </Input>
                                </div>
                            </InputGroup>
                        </FormGroup>
                    </Col>
                   
                </Row>

                {/* Dimensions */}
                <div className='mt-4'>
                    <h6 className='font-weight-bold'>Dimensions</h6>
                    <Row>
                        <Col md={6}>
                            <FormGroup>
                                <Label for="dimen_length">Length</Label>
                                <InputGroup>
                                    <Input
                                        type="number"
                                        name="dimen_length"
                                        id="dimen_length"
                                        min="0"
                                        step="0.01"
                                        value={formData.dimen_length || ''}
                                        onChange={handleDecimalChange}
                                        placeholder="0.00"
                                    />
                                    <div addonType="append">
                                        <Input
                                            type="select"
                                            name="dimen_length_unit"
                                            value={formData.dimen_length_unit}
                                            onChange={handleChange}
                                            className='custom-select'
                                        >
                                            <option value="mm">mm</option>
                                            <option value="cm">cm</option>
                                            <option value="inch">inch</option>
                                        </Input>
                                    </div>
                                </InputGroup>
                            </FormGroup>
                        </Col>
                        <Col md={6}>
                            <FormGroup>
                                <Label for="dimen_width">Width</Label>
                                <InputGroup>
                                    <Input
                                        type="number"
                                        name="dimen_width"
                                        id="dimen_width"
                                        min="0"
                                        step="0.01"
                                        value={formData.dimen_width || ''}
                                        onChange={handleDecimalChange}
                                        placeholder="0.00"
                                    />
                                    <div addonType="append">
                                        <Input
                                            type="select"
                                            name="dimen_width_unit"
                                            value={formData.dimen_width_unit}
                                            onChange={handleChange}
                                            className='custom-select'
                                        >
                                            <option value="mm">mm</option>
                                            <option value="cm">cm</option>
                                            <option value="inch">inch</option>
                                        </Input>
                                    </div>
                                </InputGroup>
                            </FormGroup>
                        </Col>
                    </Row>
                    <FormGroup className='mt-3'>
                        <Label for="dimensions">Dimensions Note</Label>
                        <Input
                            type="text"
                            name="dimensions"
                            id="dimensions"
                            value={formData.dimensions || ''}
                            onChange={handleChange}
                            placeholder="Additional dimension information"
                        />
                    </FormGroup>
                </div>
            </CardBody>
        </Card>
    )
}
export default ProductShipping