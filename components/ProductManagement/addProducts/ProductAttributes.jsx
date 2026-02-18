import { Card, CardBody, CardHeader, FormFeedback, FormGroup, Input, Label } from "reactstrap"

const ProductAttributes = ({formData,handleChange,errors}) => {
    return (
        <Card className='mb-4 border-0 '>
            <CardHeader className='bg-light'>
                <h5 className='mb-0'>Attributes</h5>
            </CardHeader>
            <CardBody>
                <FormGroup>
                    <Label for="material" className='font-weight-bold'>Material *</Label>
                    <Input
                        type="text"
                        name="material"
                        id="material"
                        value={formData.material}
                        onChange={handleChange}
                        required
                        placeholder="e.g., Gold, Silver, Leather"
                        invalid={!!errors?.material}
                    />

                    <FormFeedback>{errors?.material}</FormFeedback>
                </FormGroup>

                <FormGroup>
                    <Label for="stone_details">Stone Details</Label>
                    <Input
                        type="textarea"
                        name="stone_details"
                        id="stone_details"
                        value={formData.stone_details}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Details about stones used..."
                    />
                </FormGroup>

                <FormGroup>
                    <Label for="care_instructions">Care Instructions</Label>
                    <Input
                        type="textarea"
                        name="care_instructions"
                        id="care_instructions"
                        value={formData.care_instructions}
                        onChange={handleChange}
                        rows={3}
                        placeholder="How to care for this product..."
                    />
                </FormGroup>

                <FormGroup>
                    <Label for="certification_info">Certification Info</Label>
                    <Input
                        type="textarea"
                        name="certification_info"
                        id="certification_info"
                        value={formData.certification_info}
                        onChange={handleChange}
                        rows={3}
                        placeholder="Certification details..."
                    />
                </FormGroup>
            </CardBody>
        </Card>
    )
}
export default ProductAttributes