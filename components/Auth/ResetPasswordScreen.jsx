import { useRef, useState } from "react";
import {
    Button,
    Card,
    CardBody,
    CardTitle,
    Col,
    Container,
    Form,
    FormGroup,
    Input,
    Row,
    Spinner,
    Alert,
    FormFeedback,
} from "reactstrap";
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai";

const ResetPasswordScreen = ({ loading, userEmail, onResetPassword,ForgotPassowrdFunction }) => {
    const [Errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [Password, SetPassword] = useState({
        NewPassword: "",
        ConfirmPassword: ""
    })
    const OnPasswordChange = (e) => {
        const { name, value } = e.target
        SetPassword({
            ...Password,
            [name]: value
        })
    }
    const [otps, setOtps] = useState({
        num1: "",
        num2: "",
        num3: "",
        num4: "",
        num5: "",
        num6: "",
    });

    const inputRefs = {
        num1: useRef(null),
        num2: useRef(null),
        num3: useRef(null),
        num4: useRef(null),
        num5: useRef(null),
        num6: useRef(null),
    };

    const onInputChange = (e) => {
        const { name, value } = e.target;
        if (value && !/^\d$/.test(value)) return;

        setOtps({ ...otps, [name]: value });

        if (value && name !== "num6") {
            const nextField = `num${parseInt(name.replace("num", "")) + 1}`;
            inputRefs[nextField].current.focus();
        }

        if (Errors[name]) {
            setErrors((prev) => {
                const newErrors = { ...prev };
                delete newErrors[name];
                return newErrors;
            });
        }
    };

    const onKeyDown = (e, name) => {
        if (e.key === "Backspace" && !otps[name] && name !== "num1") {
            const prevField = `num${parseInt(name.replace("num", "")) - 1}`;
            inputRefs[prevField].current.focus();
        }
    };

    const onSubmitForm = () => {
        let errors = {}
        Object.entries(Password).forEach(([key, value]) => {
            if (value.trim() === "") {
                errors[key] = `${key} is required`
            }
        })
        if(Password.NewPassword.length<=7)
        {
             errors["password"] = "Password must be greater then 8"
        }

        if (Object.entries(otps).some(([key, value]) => value === "")) {
            errors["Opt"] = "OTP is Required"
        }

        if (Password.NewPassword !== Password.ConfirmPassword) {
            errors["password"] = "Password is not matching"
        }

        setErrors(errors)

        if (Object.entries(errors).every(([key, value]) => value === "")) {
            //  calling the api
            let payload = {
                "email_id": userEmail,
                "new_password": Password.NewPassword,
                "otp_code": parseInt(Object.entries(otps).reduce((acc, curr) => {
                    acc += curr[1]
                    return acc
                }, ""))
            }
            onResetPassword(payload)
        }
    };

    return (
        <Container className="d-flex justify-content-center align-items-center min-vh-100">
            <Row className="w-100">
                <Col md={{ size: 6, offset: 3 }}>
                    <Card className=" border-0 rounded-4 animate__animated animate__fadeIn">
                        <CardBody className="p-2">
                            <CardTitle
                                tag="h3"
                                className="text-center mb-0 fw-bold text-dark"
                            >
                                Reset Password
                            </CardTitle>
                            <p className="text-center text-muted mb-1">
                                Enter the 6-digit code sent to{" "}
                                <strong>{userEmail || "your email"}</strong>
                            </p>

                            <div>
                                {/* OTP Fields */}
                                <FormGroup>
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
                                                className="text-center mx-2 shadow-sm"
                                                style={{
                                                    width: "55px",
                                                    height: "60px",
                                                    fontSize: "1.5rem",
                                                    borderRadius: "12px",
                                                    border: Errors[key]
                                                        ? "1px solid red"
                                                        : "1px solid #ced4da",
                                                    transition: "0.2s ease",
                                                }}
                                                maxLength={1}
                                                autoFocus={index === 0}
                                            />
                                        ))}
                                    </div>

                                    <small className="text-danger">{Errors?.Opt}</small>
                                </FormGroup>

                                {/* New Password */}
                                <FormGroup className="mb-3 position-relative">
                                    <div>
                                        <Input
                                            type={showPassword ? "text" : "password"}
                                            id="newPassword"
                                            name="NewPassword"
                                            placeholder="New Password"
                                            onChange={OnPasswordChange}
                                            className="py-2 pe-5"
                                            style={{ borderRadius: "10px" }}
                                            invalid={!!Errors?.NewPassword}
                                        />
                                        <span
                                            onClick={() => setShowPassword(!showPassword)}
                                            style={{
                                                position: "absolute",
                                                right: "15px",
                                                top: "50%",
                                                transform: "translateY(-50%)",
                                                cursor: "pointer",
                                            }}
                                        >
                                            {showPassword ? <AiOutlineEyeInvisible size={18} /> : <AiOutlineEye size={18} />}
                                        </span>
                                    </div>

                                    <FormFeedback>{Errors?.NewPassword}</FormFeedback>
                                </FormGroup>

                                {/* Confirm Password */}
                                <FormGroup className="mb-4">
                                    <Input
                                        type="password"
                                        id="ConfirmPassword"
                                        name="ConfirmPassword"
                                        onChange={OnPasswordChange}
                                        placeholder="Confirm Password"
                                        className="py-2"
                                        style={{ borderRadius: "10px" }}
                                        invalid={!!Errors?.ConfirmPassword || !!Errors?.password}
                                    />
                                    <FormFeedback>{Errors?.ConfirmPassword || Errors?.password}</FormFeedback>
                                </FormGroup>

                                {/* Reset Button */}
                                <Button
                                    onClick={onSubmitForm}
                                    className="d-flex justify-content-center align-items-center py-2 fw-bold"
                                    style={{
                                        borderRadius: "10px",
                                        fontSize: "1rem",
                                        background:
                                            "linear-gradient(135deg, #ff416c 0%, #ff4b2b 100%)",
                                        border: "none",
                                        boxShadow: "0 4px 12px rgba(255, 65, 108, 0.4)",
                                    }}
                                >
                                    {loading ? <Spinner size="sm" /> : "Reset Password ➔"}
                                </Button>

                                {/* Resend OTP */}
                                <p className="text-center mt-3 text-muted">
                                    Didn’t get the code?{" "}
                                    <span
                                        className="text-danger fw-bold"
                                        style={{ cursor: "pointer" }}
                                        onClick={ForgotPassowrdFunction}
                                    >
                                        Resend OTP
                                    </span>
                                </p>
                            </div>
                        </CardBody>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default ResetPasswordScreen;
