import { Col, FormGroup, Input, Label, Row } from "reactstrap"

const CategoryDisplaySettings = ({formData,handleChange}) => {
    return (
        <>
            <h4 className="mt-2 mb-2 fw-bold">Display Settings</h4>
            <Row>
                <Col md={4}>
                    <FormGroup check>
                        <Label check>
                            <Input
                                type="checkbox"
                                name="is_active"
                                checked={formData?.is_active}
                                onChange={handleChange}
                            />{' '}
                            Active
                        </Label>
                    </FormGroup>
                </Col>
                <Col md={4}>
                    <FormGroup check>
                        <Label check>
                            <Input
                                type="checkbox"
                                name="menu_display"
                                checked={formData?.menu_display}
                                onChange={handleChange}
                            />{' '}
                            Show in Menu
                        </Label>
                    </FormGroup>
                </Col>
                <Col md={4}>
                    <FormGroup check>
                        <Label check>
                            <Input
                                type="checkbox"
                                name="home_featured"
                                checked={formData?.home_featured}
                                onChange={handleChange}
                            />{' '}
                            Feature on Homepage
                        </Label>
                    </FormGroup>
                </Col>

                  <Col md={4}>
                    <FormGroup check>
                        <Label check>
                            <Input
                                type="checkbox"
                                name="home_icons"
                                checked={formData?.home_icons}
                                onChange={handleChange}
                            />{' '}
                            Is Home Icon
                        </Label>
                    </FormGroup>
                </Col>
            </Row>
        </>
    )
}

export default CategoryDisplaySettings