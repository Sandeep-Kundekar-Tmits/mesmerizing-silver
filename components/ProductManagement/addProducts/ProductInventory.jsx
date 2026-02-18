import { Card, CardBody, CardHeader, Col, FormGroup, Input, Label, Row } from "reactstrap"

const ProductInventory = ({ formData, handleChange, handleNumberChange }) => {
    return (
        <Card className='mb-4 border-0 '>
            <CardHeader className='bg-light'>
                <h5 className='mb-0'>Inventory</h5>
            </CardHeader>
            <CardBody>
                <Row>
                    <Col md={6}>
                        <FormGroup>
                            <Label for="sku" className='font-weight-bold'>SKU</Label>
                            <Input
                                type="text"
                                name="sku"
                                id="sku"
                                value={formData.sku}
                                onChange={handleChange}
                                placeholder="SKU-001"
                            />
                        </FormGroup>
                    </Col>
                    <Col md={6}>
                        <FormGroup>
                            <Label for="style">Style</Label>
                            <Input
                                type="text"
                                name="style"
                                id="style"
                                value={formData.style}
                                onChange={handleChange}
                                placeholder="e.g., Modern, Classic"
                            />
                        </FormGroup>
                    </Col>
                </Row>

                <Row className='mt-3'>

                    <Col md={6}>
                        <FormGroup>
                            <Label for="max_purchase_qty">Max Purchase Quantity</Label>
                            <Input
                                type="number"
                                name="max_purchase_qty"
                                id="max_purchase_qty"
                                min="1"
                                value={formData.max_purchase_qty}
                                onChange={handleNumberChange}
                                placeholder="10"
                            />
                        </FormGroup>
                    </Col>
                </Row>
            </CardBody>
        </Card>
    )
}
export default ProductInventory