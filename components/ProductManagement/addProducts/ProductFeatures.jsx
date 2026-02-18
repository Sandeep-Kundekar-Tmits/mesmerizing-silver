import { Card, CardBody, CardHeader, FormGroup, FormText, Input, Label } from "reactstrap"

const ProductFeatures = ({ handleChange, formData }) => {
    return (<Card className='mb-4 border-0 '>
        <CardHeader className='bg-light'>
            <h5 className='mb-0'>Product Features</h5>
        </CardHeader>
        <CardBody>
            <FormGroup check className="mb-3">
                <Input
                    type="checkbox"
                    name="is_best_featured"
                    id="is_best_featured"
                    checked={formData.is_best_featured}
                    onChange={handleChange}
                />
                <Label for="is_best_featured" check className='font-weight-bold'>Best Featured Product</Label>
            </FormGroup>

            <FormGroup check className="mb-3">
                <Input
                    type="checkbox"
                    name="is_category_featured"
                    id="is_category_featured"
                    checked={formData.is_category_featured}
                    onChange={handleChange}
                />
                <Label for="is_category_featured" check className='font-weight-bold'>Category Featured Product</Label>
            </FormGroup>


            <FormGroup check>
                <Input
                    type="checkbox"
                    name="is_active"
                    id="is_active"
                    checked={formData.is_active}
                    onChange={handleChange}
                />
                <Label for="is_active" check className='font-weight-bold'>Active</Label>
                <FormText className='d-block text-muted'>Active products will be visible to customers</FormText>
            </FormGroup>

            <FormGroup check>
                <Input
                    type="checkbox"
                    name="in_stock"
                    id="in_stock"
                    checked={formData.in_stock}
                    onChange={handleChange}
                />
                <Label for="in_stock" check className='font-weight-bold'>In Stock</Label>
            </FormGroup>

            <FormGroup check className='mt-4 pt-2'>
                <Input
                    type="checkbox"
                    name="free_shipping"
                    id="free_shipping"
                    checked={formData.free_shipping}
                    onChange={handleChange}
                />
                <Label for="free_shipping" check className='font-weight-bold'>Free Shipping</Label>
            </FormGroup>

        </CardBody>
    </Card>
    )
}
export default ProductFeatures