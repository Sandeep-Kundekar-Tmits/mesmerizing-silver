import { Card, CardBody, CardHeader, FormGroup, Input, Label } from "reactstrap"

const ProductSEO = ({formData,handleChange}) => {
    return (
        <Card className='mb-4 border-0 '>
            <CardHeader className='bg-light'>
                <h5 className='mb-0'>SEO</h5>
            </CardHeader>
            <CardBody>
                <FormGroup>
                    <Label for="meta_title">Meta Title</Label>
                    <Input
                        type="text"
                        name="meta_title"
                        id="meta_title"
                        value={formData.meta_title}
                        onChange={handleChange}
                        maxLength="70"
                        placeholder="Optimized title for search engines"
                    />
                    <div className={`text-right small ${formData.meta_title.length > 65 ? 'text-danger' : 'text-muted'}`}>
                        {formData.meta_title.length}/70 characters
                    </div>
                </FormGroup>

                <FormGroup className='mt-3'>
                    <Label for="meta_desc">Meta Description</Label>
                    <Input
                        type="textarea"
                        name="meta_desc"
                        id="meta_desc"
                        value={formData.meta_desc}
                        onChange={handleChange}
                        maxLength="200"
                        rows={3}
                        placeholder="Brief description for search results"
                    />
                    <div className={`text-right small ${formData.meta_desc.length > 180 ? 'text-danger' : 'text-muted'}`}>
                        {formData.meta_desc.length}/200 characters
                    </div>
                </FormGroup>
            </CardBody>
        </Card>
    )
}
export default ProductSEO