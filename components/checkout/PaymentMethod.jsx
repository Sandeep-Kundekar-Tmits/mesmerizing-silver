import { FaCreditCard, FaMoneyBillWave } from "react-icons/fa";
import { SiRazorpay } from "react-icons/si";
import { Card, CardBody, CardTitle, Col, FormGroup, Input, Label, Row, Form } from "reactstrap";
import { useState } from "react";

const PaymentMethod = () => {
    const [selectedMethod, setSelectedMethod] = useState("creditCard");
    const [razorpayEmail, setRazorpayEmail] = useState("");
    const [razorpayPhone, setRazorpayPhone] = useState("");

    const handlePaymentMethodChange = (method) => {
        setSelectedMethod(method);
    };

    return (
        <Card className="mb-4 shadow-sm">
            <CardBody>
                <CardTitle tag="h5" className="d-flex align-items-center">
                    <FaCreditCard className="mr-2" /> Payment Method
                </CardTitle>
                <Form>
                    <FormGroup tag="fieldset">
                        <FormGroup check className="mb-3">
                            <Label check>
                                <Input
                                    type="radio"
                                    name="paymentMethod"
                                    checked={selectedMethod === "creditCard"}
                                    onChange={() => handlePaymentMethodChange("creditCard")}
                                />{' '}
                                Credit/Debit Card
                            </Label>
                        </FormGroup>

                        {selectedMethod === "creditCard" && (
                            <div className="ml-4 mt-2">
                                <Row>
                                    <Col md={12}>
                                        <FormGroup>
                                            <Label>Card Number</Label>
                                            <Input placeholder="1234 5678 9012 3456" />
                                        </FormGroup>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col md={6}>
                                        <FormGroup>
                                            <Label>Expiration Date</Label>
                                            <Input placeholder="MM/YY" />
                                        </FormGroup>
                                    </Col>
                                    <Col md={6}>
                                        <FormGroup>
                                            <Label>CVV</Label>
                                            <Input placeholder="123" />
                                        </FormGroup>
                                    </Col>
                                </Row>
                            </div>
                        )}

                        <FormGroup check className="mb-3">
                            <Label check>
                                <Input
                                    type="radio"
                                    name="paymentMethod"
                                    checked={selectedMethod === "razorpay"}
                                    onChange={() => handlePaymentMethodChange("razorpay")}
                                />{' '}
                                <SiRazorpay className="mr-1" /> Razorpay
                            </Label>
                        </FormGroup>

                        {selectedMethod === "razorpay" && (
                            <div className="ml-4 mt-2">
                                <Row>
                                    <Col md={12}>
                                        <FormGroup>
                                            <Label>Email</Label>
                                            <Input
                                                type="email"
                                                placeholder="your@email.com"
                                                value={razorpayEmail}
                                                onChange={(e) => setRazorpayEmail(e.target.value)}
                                                required
                                            />
                                        </FormGroup>
                                    </Col>
                                </Row>
                                <Row>
                                    <Col md={12}>
                                        <FormGroup>
                                            <Label>Phone Number</Label>
                                            <Input
                                                type="tel"
                                                placeholder="+91 9876543210"
                                                value={razorpayPhone}
                                                onChange={(e) => setRazorpayPhone(e.target.value)}
                                                required
                                            />
                                        </FormGroup>
                                    </Col>
                                </Row>
                                <small className="text-muted">
                                    You'll be redirected to Razorpay's secure payment gateway to complete your transaction.
                                </small>
                            </div>
                        )}

                        <FormGroup check>
                            <Label check>
                                <Input
                                    type="radio"
                                    name="paymentMethod"
                                    checked={selectedMethod === "cod"}
                                    onChange={() => handlePaymentMethodChange("cod")}
                                />{' '}
                                <FaMoneyBillWave className="mr-1" /> Cash on Delivery
                            </Label>
                        </FormGroup>

                        {selectedMethod === "cod" && (
                            <div className="ml-4 mt-2">
                                <small className="text-muted">
                                    Pay with cash when your order is delivered.
                                </small>
                            </div>
                        )}
                    </FormGroup>
                </Form>
            </CardBody>
        </Card>
    );
};

export default PaymentMethod;