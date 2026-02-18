import React, { useState, useRef, useEffect } from 'react';
import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    CardTitle,
    Form,
    FormGroup,
    Label,
    Input,
    Button,
    Alert,
    Spinner
} from 'reactstrap';

const OTPScreen = ({ VerifyOtp, ResendOtp, BacktoLogin, userEmail, loading, isshowLogin = true }) => {
    const [otps, setOtps] = useState({
        num1: "",
        num2: "",
        num3: "",
        num4: "",
        num5: "",
        num6: "",
    });
    const [Errors, setErrors] = useState({});
    const [timeLeft, setTimeLeft] = useState(45); // Initial countdown time in seconds
    const [isResendDisabled, setIsResendDisabled] = useState(true);

    // Create refs for each input field
    const inputRefs = {
        num1: useRef(null),
        num2: useRef(null),
        num3: useRef(null),
        num4: useRef(null),
        num5: useRef(null),
        num6: useRef(null),
    };

    // Countdown timer effect
    useEffect(() => {
        // Start the timer when component mounts
        setIsResendDisabled(true);
        const timer = setInterval(() => {
            setTimeLeft(prevTime => {
                if (prevTime <= 1) {
                    clearInterval(timer);
                    setIsResendDisabled(false);
                    return 0;
                }
                return prevTime - 1;
            });
        }, 1000);

        // Clean up the interval on component unmount
        return () => clearInterval(timer);
    }, []);

    const handleResendOtp = () => {
        // Reset the timer when resend is clicked
        setTimeLeft(45);
        setIsResendDisabled(true);

        // Start the countdown again
        const timer = setInterval(() => {
            setTimeLeft(prevTime => {
                if (prevTime <= 1) {
                    clearInterval(timer);
                    setIsResendDisabled(false);
                    return 0;
                }
                return prevTime - 1;
            });
        }, 1000);

        // Call the ResendOtp function from props
        ResendOtp();
    };

    const onInputChange = (e) => {
        const { name, value } = e.target;

        // Only allow numbers
        if (value && !/^\d$/.test(value)) {
            return;
        }

        setOtps({
            ...otps,
            [name]: value
        });

        // Move to next field if a number was entered
        if (value && name !== 'num6') {
            const nextField = `num${parseInt(name.replace('num', '')) + 1}`;
            inputRefs[nextField].current.focus();
        }

        // Clear error for this field if it exists
        if (Errors[name]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const onKeyDown = (e, name) => {
        // Handle backspace to move to previous field
        if (e.key === 'Backspace' && !otps[name] && name !== 'num1') {
            const prevField = `num${parseInt(name.replace('num', '')) - 1}`;
            inputRefs[prevField].current.focus();
        }
    };

    const onSubmitForm = () => {
        let newErrors = {};
        Object.entries(otps).forEach(([key, value]) => {
            if (!value) {
                newErrors[key] = `${key} is required`;
            }
            else if (!/^\d$/.test(value)) {
                newErrors[key] = `${key} must be a number`;
            }
        });
        setErrors(newErrors);

        if (Object.values(otps).every((val) => val.trim() !== "")) {
            let otp = Object.values(otps).join("");
            VerifyOtp(otp);
        }
    };

    return (
        <Container className="d-flex justify-content-center align-items-center">
            <Row>
                <Col md={12}>
                    <Card className="border-0">
                        <CardBody className="p-4">
                            <CardTitle tag="h4" className="text-center mb-3 fw-bolder">Verify Your Identity</CardTitle>

                            <p className="text-center mb-4">
                                We've sent a 6-digit verification code { isshowLogin && `to your "${userEmail}"`} 
                            </p>

                            <Alert color="danger" className="text-center" style={{ display: 'none' }}>
                                Error message would appear here
                            </Alert>

                            <Form>
                                <FormGroup>
                                    <Label for="otp-input" className="text-center w-100 mb-3">
                                        Enter Verification Code
                                    </Label>
                                    <div className="d-flex justify-content-center mb-4">
                                        {Object.entries(otps).map(([key, value], index) => (
                                            <Input
                                                key={index}
                                                innerRef={inputRefs[key]}
                                                id={`otp-${index}`}
                                                type="text"
                                                name={key}
                                                value={value}
                                                onChange={onInputChange}
                                                onKeyDown={(e) => onKeyDown(e, key)}
                                                className="text-center mx-1 focus-ring rounded"
                                                style={{
                                                    width: '55px',
                                                    fontSize: '1.2rem',
                                                    border: `${Errors[key] ? "solid red 1px" : ""}`
                                                }}
                                                maxLength={1}
                                                autoFocus={index === 0}
                                            />
                                        ))}
                                    </div>
                                </FormGroup>

                                <Button
                                    color="danger"
                                    block
                                    className='d-flex justify-content-center align-content-center'
                                    onClick={onSubmitForm}
                                    style={{
                                        borderRadius: '8px',
                                        padding: '10px',
                                        fontWeight: '600',
                                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                    }}
                                >
                                    {loading ? <Spinner>Loading...</Spinner> : "Verify ➔"}
                                </Button>

                                <div className="text-center mt-1">
                                    <p className='mb-1'>
                                        Didn't receive code?{' '}
                                        <Button
                                            color="primary"
                                            disabled={isResendDisabled}
                                            className={`p-0 bg-transparent ${isResendDisabled ? 'text-muted' : 'text-primary'} border-0`}
                                            type="button"
                                            onClick={handleResendOtp}
                                        >
                                            {isResendDisabled ? `Resend (${timeLeft}s)` : 'Resend'}
                                        </Button>
                                    </p>
                                    <hr className='container mt-0 mb-1 pt-0' />
                                    {
                                        isshowLogin && <Button
                                            color="link"
                                            className="mt-0 pt-0"
                                            type="button"
                                            onClick={BacktoLogin}
                                        >
                                            Back to Login
                                        </Button>
                                    }

                                </div>
                            </Form>
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default OTPScreen;