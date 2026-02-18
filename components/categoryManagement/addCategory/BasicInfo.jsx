import { Col, FormFeedback, FormGroup, FormText, Input, Label, Row } from "reactstrap"

const BasicInfo = ({ formData, handleChange, Errors }) => {
    return (
        <>
            <h4 className="mb-2 fw-bold">Basic Information</h4>
            <Row>
                <Col md={6}>
                    <FormGroup>
                        <Label for="name">Category Name *</Label>
                        <Input
                            type="text"
                            name="name"
                            id="name"
                            value={formData?.name}
                            onChange={handleChange}
                            maxLength="255"
                            invalid={!!Errors?.name}
                        />
                        <FormFeedback>
                            {Errors?.name}
                        </FormFeedback>
                    </FormGroup>
                </Col>
                <Col md={6}>
                    <FormGroup>
                        <Label for="slug">Slug *</Label>
                        <Input
                            type="text"
                            name="slug"
                            id="slug"
                            disabled={true}
                            value={formData?.slug}
                            maxLength="255"
                            invalid={!!Errors?.slug}
                        />
                        <FormFeedback>
                            {Errors?.slug}
                        </FormFeedback>
                        <FormText>Unique identifier for the category URL</FormText>
                    </FormGroup>
                </Col>
            </Row>
        </>
    )
}
export default BasicInfo