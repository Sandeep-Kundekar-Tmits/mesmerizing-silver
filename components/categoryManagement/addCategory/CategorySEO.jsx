import { Col, FormGroup, FormText, Input, Label, Row } from "reactstrap"

const CategorySEO = ({formData,handleChange}) => {
    return (
        <>
            <h4 className="mt-5 mb-4">SEO Settings</h4>
            <Row>
                <Col md={6}>
                    <FormGroup>
                        <Label for="meta_title">Meta Title</Label>
                        <Input
                            type="text"
                            name="meta_title"
                            id="meta_title"
                            value={formData?.meta_title}
                            onChange={handleChange}
                            maxLength="70"
                        />
                        <FormText>Max 70 characters</FormText>
                    </FormGroup>
                </Col>
                <Col md={6}>
                    <FormGroup>
                        <Label for="meta_desc">Meta Description</Label>
                        <Input
                            type="text"
                            name="meta_desc"
                            id="meta_desc"
                            value={formData?.meta_desc}
                            onChange={handleChange}
                            maxLength="200"
                        />
                        <FormText>Max 200 characters</FormText>
                    </FormGroup>
                </Col>
            </Row>
            <FormGroup>
                <Label for="schema_markup">Schema Markup</Label>
                <Input
                    type="textarea"
                    name="schema_markup"
                    id="schema_markup"
                    value={formData?.schema_markup}
                    onChange={handleChange}
                    rows={5}
                />
            </FormGroup>
        </>
    )
}
export default CategorySEO