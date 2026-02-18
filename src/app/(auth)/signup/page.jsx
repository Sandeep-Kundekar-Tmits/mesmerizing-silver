"use client"
import React, { useState } from "react";
import {
    Container,
    Form,
    FormGroup,
    Label,
    Input,
    Button,
    Row,
    Col,
    FormText,
    FormFeedback,
    Spinner
} from "reactstrap";
import { IoEyeOutline } from "react-icons/io5";
import { IoEyeOffOutline } from "react-icons/io5";
import OTPScreen from "../../../../components/Auth/OTPScreen";
import { useRouter } from "next/navigation";
import { usePostApiCall } from "@/hooks/usePostApi";
import { CUSTOMER_SEND_OTP, CUSTOMER_SIGNUP, VERIFY_OTP } from "@/constant";
import { initializeDeviceId } from "@/utilities/DeviceId";
import useToaster from "@/hooks/useToaster";
import Link from "next/link";



const SignUp = () => {
    const navigate = useRouter()
    const { error, success, info, warning } = useToaster()
    const [showOTPScreen, setShowOTPScreen] = useState(false)
    //  customer register api
    const { postData: RegisterCustomer, loading: RegisterCostomerLoading, error: RegisterCostomerError } = usePostApiCall(false, "User Registerd Successfully", () => { })
    // customer  send otp api 
    const { postData: SendOTP, error: SendOtpError, loading: OTPloading } = usePostApiCall(false, "OTP has sent on your email id", () => { })

    // customer otp varification api
    const { postData: VerifyOtpFunc, loading: VerifyOtpLoading, error: verifyOtpError } = usePostApiCall(false, "User Verified successfully", () => { })
    const [SignUpInfo, setSignUpInfo] = useState({
        first_name: "",
        last_name: "",
        phone_number: "",
        phone_code: "+91",
        email_id: "",
        password: "",
        confirm_password: ""
    })

    const [Errors, setErrors] = useState({})

    const onInputChange = (e) => {
        const { name, value } = e.target;

        // First update the state
        setSignUpInfo((info) => ({
            ...info,
            [name]: value
        }));
    };

    const onSubmitForm = async () => {
        let newErrors = {};

        // Required field validations
        if (!SignUpInfo.first_name.trim()) newErrors.first_name = "First name is required";
        if (!SignUpInfo.last_name.trim()) newErrors.last_name = "Last name is required";
        if (!SignUpInfo.email_id.trim()) {
            newErrors.email_id = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(SignUpInfo.email_id)) {
            newErrors.email_id = "Please enter a valid email";
        }

        // Password validations
        if (!SignUpInfo.password) {
            newErrors.password = "Password is required";
        } else if (SignUpInfo.password.length < 8) {
            newErrors.password = "Password must be at least 8 characters";
        }

        // Confirm password validations
        if (!SignUpInfo.confirm_password) {
            newErrors.confirm_password = "Please confirm your password";
        } else if (SignUpInfo.password !== SignUpInfo.confirm_password) {
            newErrors.confirm_password = "Passwords do not match";
        }

        // Phone number validation
        if (!SignUpInfo.phone_number) {
            newErrors.phone_number = "Phone number is required";
        } else if (!/^\d{10}$/.test(SignUpInfo.phone_number)) {
            newErrors.phone_number = "Please enter a valid 10-digit phone number";
        }

        setErrors(newErrors);

        // Only submit if no errors
        if (Object.keys(newErrors).length === 0) {

            //customer register Api call
            let customerRegistered = await RegisterCustomer(CUSTOMER_SIGNUP, SignUpInfo)
            if (customerRegistered) {
                // now calling send otp to email api
                let isOtpSend = await SendOTP(CUSTOMER_SEND_OTP, {
                    email_id: SignUpInfo.email_id
                })

                if (isOtpSend) {
                    // show otp screen
                    setShowOTPScreen(true)
                }
            }
            // if error occurs

        }
    };

    const [ShowPasswords, setShowPasswords] = useState({
        showPassword: false,
        showConfirmPassword: false
    })

    const BackToLoginPage = () => {
        navigate.push("/signin")
    }
    const ResendOtp = async () => {
        let isOtpSend = await SendOTP(CUSTOMER_SEND_OTP, {
            email_id: SignUpInfo.email_id
        })

    }

    // verify otp api call
    const VerifyOtp = async (otp) => {
        let device_id = initializeDeviceId()
        let isVerified = await VerifyOtpFunc(VERIFY_OTP, {
            email_id: SignUpInfo.email_id,
            otp_code: otp,
            device_id: device_id
        })

        if (isVerified) {
            localStorage.setItem("customer_token", JSON.stringify(isVerified.token))
            localStorage.setItem("customer_id", JSON.stringify(isVerified?.customer_id))
            navigate.push("/")
        }
    }

    return (
        <>
            {
                showOTPScreen ? <OTPScreen
                    BacktoLogin={BackToLoginPage}
                    ResendOtp={ResendOtp}
                    VerifyOtp={VerifyOtp}
                    userEmail={SignUpInfo.email_id}
                    loading={VerifyOtpLoading}
                /> :
                    <Container fluid className="p-4 rounded " style={{ maxWidth: '500px' }}>
                        <h3 className="text-center text-black mb-1 fw-bolder" >Enter Account Details</h3>
                        <div>

                            {/* first name */}
                            <FormGroup>
                                <Input
                                    type="text"
                                    id="firstName"
                                    value={SignUpInfo.first_name}
                                    name="first_name"
                                    placeholder="Enter First Name"
                                    onChange={onInputChange}
                                    required
                                    style={{ borderRadius: '8px' }}
                                    invalid={!!Errors.first_name}
                                />
                                <FormFeedback>{Errors.first_name}</FormFeedback>
                            </FormGroup>


                            {/* last name */}
                            <FormGroup>
                                <Input
                                    type="text"
                                    id="lastName"
                                    value={SignUpInfo.last_name}
                                    onChange={onInputChange}
                                    name="last_name"
                                    placeholder="Enter Last Name"
                                    required
                                    style={{ borderRadius: '8px' }}
                                    invalid={!!Errors.last_name}
                                />
                                <FormFeedback>{Errors.last_name}</FormFeedback>
                            </FormGroup>



                            {/* email */}
                            <FormGroup>
                                <Input
                                    type="email"
                                    id="email"
                                    value={SignUpInfo.email_id}
                                    onChange={onInputChange}
                                    name="email_id"
                                    placeholder="Enter Email"
                                    required
                                    style={{ borderRadius: '8px' }}
                                    invalid={!!Errors.email_id}
                                />
                                <FormFeedback>{Errors.email_id}</FormFeedback>
                                {/* <FormText color="muted">
                                    We'll never share your email with anyone else.
                                </FormText> */}
                            </FormGroup>

                            {/* password */}
                            <FormGroup>
                                <div className="d-flex align-items-center rounded" style={{ borderRadius: '8px', border: '1px solid #ced4da' }}>
                                    <Input
                                        type={ShowPasswords.showPassword ? "text" : "password"}
                                        id="Password"
                                        value={SignUpInfo.password}
                                        onChange={onInputChange}
                                        className="border-0 w-75 rounded"
                                        name="password"
                                        placeholder="Enter Password"
                                        invalid={!!Errors?.password}
                                    />
                                    <button className="w-25 d-flex justify-content-end me-2" onClick={() => {
                                        setShowPasswords({
                                            ...ShowPasswords,
                                            showPassword: !ShowPasswords.showPassword
                                        })
                                    }}>
                                        {
                                            ShowPasswords.showPassword ?
                                                <IoEyeOutline style={{ width: "20px", height: "20px" }} /> :
                                                <IoEyeOffOutline style={{ width: "20px", height: "20px" }} />
                                        }
                                    </button>
                                </div>
                                <small className="fw-bolder text-danger">{Errors?.password}</small>
                            </FormGroup>


                            {/* confirm Password */}
                            <FormGroup>
                                <div className="d-flex align-items-center rounded" style={{ borderRadius: '8px', border: '1px solid #ced4da' }}>
                                    <Input
                                        type={ShowPasswords.showConfirmPassword ? "text" : "password"}
                                        id="Password"
                                        value={SignUpInfo.confirm_password}
                                        onChange={onInputChange}
                                        name="confirm_password"
                                        className="border-0 w-75 rounded"
                                        placeholder="Confirm Password"
                                        invalid={!!Errors?.confirm_password}
                                        required
                                    />
                                    {/* <button className="w-25 d-flex justify-content-end me-2" onClick={() => {
                                        setShowPasswords({
                                            ...ShowPasswords,
                                            showConfirmPassword: !ShowPasswords.showConfirmPassword
                                        })
                                    }}>
                                        {
                                            ShowPasswords.showConfirmPassword ?
                                                <IoEyeOutline style={{ width: "20px", height: "20px" }} /> :
                                                <IoEyeOffOutline style={{ width: "20px", height: "20px" }} />
                                        }
                                    </button> */}
                                </div>
                                <small className="fw-bolder text-danger">{Errors?.confirm_password}</small>
                            </FormGroup>

                            <FormGroup>
                                <Row>
                                    <Col xs={4}>
                                        <Input
                                            type="select"
                                            onChange={onInputChange}
                                            value={SignUpInfo.phone_code}
                                            name="phone_code"
                                            style={{ borderRadius: '8px 0 0 8px', border: '1px solid #ced4da' }}
                                        >
                                            <option value="+91">+91 (IN)</option>
                                        </Input>
                                    </Col>
                                    <Col xs={8}>
                                        <Input
                                            type="tel"
                                            value={SignUpInfo.phone_number}
                                            onChange={onInputChange}
                                            onKeyPress={(e) => {
                                                if (!/[0-9]/.test(e.key) &&
                                                    e.key !== 'Backspace' &&
                                                    e.key !== 'Tab' &&
                                                    e.key !== 'Enter' &&
                                                    e.key !== 'ArrowLeft' &&
                                                    e.key !== 'ArrowRight') {
                                                    e.preventDefault();
                                                }
                                            }}
                                            name="phone_number"
                                            placeholder="Enter Phone Number"
                                            style={{ borderRadius: '0 8px 8px 0' }}
                                            invalid={!!Errors?.phone_number}
                                            maxLength={10}
                                        />
                                        <small className="fw-bolder text-danger">{Errors?.phone_number}</small>
                                    </Col>
                                </Row>
                            </FormGroup>

                            <Button
                                color="danger"
                                onClick={onSubmitForm}
                                block
                                disabled={RegisterCostomerLoading}
                                className="d-flex justify-content-center align-content-center"
                                style={{
                                    borderRadius: '8px',
                                    padding: '10px',
                                    fontWeight: '600',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                }}
                            >

                                {
                                    RegisterCostomerLoading ? <Spinner>
                                        Loading...
                                    </Spinner> : "   SignUp ➔"
                                }

                            </Button>
                        </div>
                        <div className="text-center mb-0">
                            <p className="text-muted mb-0 pb-0">
                                Already have an account?{' '}
                                <Link href="/signin" className="text-danger fw-bold" style={{ textDecoration: 'none' }}>
                                    Sign In
                                </Link>
                            </p>
                        </div>
                    </Container>
            }
        </>


        // <OTPScreen/>
    );
};

export default SignUp;