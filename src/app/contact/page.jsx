"use client"
import { Container, Form, FormGroup, Label, Input, Button, Row, Col } from 'reactstrap';
import Breadcrumbs from '../../../components/Breadcrubs';

const ContactForm = () => {
    return (
        <>
            <Breadcrumbs parent="Home" title="Contact" />
            <div className='bg-white py-3'>
                <Container className="my-2 ">
                    <h2 className="mb-4">We'd love to hear from you</h2>

                    <Form>
                        <Row>
                            <Col md={6}>
                                <FormGroup>
                                    <Label for="fullName">Full Name</Label>
                                    <Input
                                        type="text"
                                        id="fullName"
                                        placeholder="Your name"
                                        className="mb-3 rounded"
                                    />
                                </FormGroup>
                            </Col>

                            <Col md={6}>
                                <FormGroup>
                                    <Label for="phoneNumber">Phone Number</Label>
                                    <Input
                                        type="tel"
                                        id="phoneNumber"
                                        placeholder="Your number"
                                        className="mb-3 rounded"
                                    />
                                </FormGroup>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={6}>
                                <FormGroup>
                                    <Label for="email">Email ID</Label>
                                    <Input
                                        type="email"
                                        id="email"
                                        placeholder="Your email id"
                                        className="mb-3 rounded"
                                    />
                                </FormGroup>
                            </Col>

                            <Col md={6}>
                                <FormGroup>
                                    <Label for="queryType">Type</Label>
                                    <Input
                                        type="select"
                                        id="queryType"
                                        className="mb-3 rounded"
                                    >
                                        <option>General Queries</option>
                                        <option>Support</option>
                                        <option>Feedback</option>
                                        <option>Other</option>
                                    </Input>
                                </FormGroup>
                            </Col>
                        </Row>

                        <FormGroup>
                            <Label for="message">Message</Label>
                            <Input
                                type="textarea"
                                id="message"
                                placeholder="Any additional notes/remarks/concerns"
                                rows="5"
                                className="mb-4 rounded"
                            />
                        </FormGroup>

                        <Button color="danger" size="lg" className="py-2 rounded">
                            SUBMIT
                        </Button>
                    </Form>
                </Container>
            </div>
        </>
    );
};

export default ContactForm;