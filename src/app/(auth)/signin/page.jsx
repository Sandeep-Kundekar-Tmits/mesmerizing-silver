"use client"
import React, { useState } from 'react';
import {
    Container,
    FormGroup,
    Label,
    Input,
    Button,
    FormText,
    FormFeedback,
    Spinner,
} from 'reactstrap';
import { IoEyeOffOutline, IoEyeOutline } from 'react-icons/io5';
import Link from 'next/link';
import { usePostApiCall } from '@/hooks/usePostApi';
import { COSTOMER_LOGIN } from '@/constant';
import { initializeDeviceId } from '@/utilities/DeviceId';
import { useRouter } from 'next/navigation';

const LoginPage = () => {

    const navigate = useRouter()
    const { postData: SigninFunc, loading: SignLoading } = usePostApiCall(false, "User logged in successfully")
    const [SignUpInfo, SetSignUpInfo] = useState({
        email_id: "",
        password: ""
    })
    const [Errors, setErrors] = useState({})
    const [showPassword, setShowPassword] = useState(false)

    const onInputChange = (e) => {
        const { name, value } = e.target
        SetSignUpInfo({
            ...SignUpInfo,
            [name]: value
        })
    }

    const togglePasswordVisibility = () => {
        setShowPassword(!showPassword)
    }


    const SubmitForm = async () => {
        let newErrors = {}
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

        setErrors(newErrors)

        if (Object.keys(newErrors).length === 0) {
            //    submit form login api call
            let signin = await SigninFunc(COSTOMER_LOGIN, {
                ...SignUpInfo,
                device_id: initializeDeviceId()
            })

            if (signin) {
                localStorage.setItem("customer_token", JSON.stringify(signin.token))
                localStorage.setItem("customer_id", JSON.stringify(signin?.customer_id))
                const prevPath = sessionStorage.getItem("prevPath") || "/";
                navigate.push(prevPath);
            }

        }
    }
    return (
        <Container fluid className="p-4 rounded " style={{ maxWidth: '500px' }}>
            <h3 className="text-center text-black mb-1 fw-bolder" >SignIn</h3>
            <div>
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
                            type={showPassword ? "text" : "password"}
                            id="Password"
                            value={SignUpInfo.password}
                            onChange={onInputChange}
                            className="border-0 w-75 rounded"
                            name="password"
                            placeholder="Enter Password"
                            invalid={!!Errors?.password}
                        />
                        <button
                            type="button"
                            className="w-25 d-flex justify-content-end me-2 bg-transparent border-0"

                        >
                            {
                                showPassword ?
                                    <IoEyeOutline style={{ width: "20px", height: "20px" }} onClick={togglePasswordVisibility} /> :
                                    <IoEyeOffOutline style={{ width: "20px", height: "20px" }} onClick={togglePasswordVisibility} />
                            }
                        </button>
                    </div>
                    <small className="fw-bolder text-danger">{Errors?.password}</small>
                </FormGroup>
                <Button
                    color="danger"
                    block
                    onClick={SubmitForm}
                    className="d-flex justify-content-center align-content-center mb-3"
                    style={{
                        borderRadius: '8px',
                        padding: '10px',
                        fontWeight: '600',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}
                >
                    {
                        SignLoading ? <Spinner>
                            Loading...
                        </Spinner> : " SignIn ➔"
                    }

                </Button>

                {/* Sign up option */}
                <div className="text-center mb-0">
                    <p className="text-muted mb-0 pb-0">
                        Don't have an account?{' '}
                        <Link href="/signup" className="text-danger fw-bold" style={{ textDecoration: 'none' }}>
                            Sign Up
                        </Link>
                    </p>
                    <p className="text-muted mb-0 pb-0">
                        <Link href="/forgot-password" className="text-primary" style={{ textDecoration: 'none' }}>
                            Forgot Password?
                        </Link>
                    </p>
                </div>
            </div>
        </Container>
    );
};

export default LoginPage;