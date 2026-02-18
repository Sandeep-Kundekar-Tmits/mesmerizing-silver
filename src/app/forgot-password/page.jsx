"use client"
import { Button, Col, Container, Form, FormFeedback, FormGroup, FormText, Input, Row, Spinner } from "reactstrap"
import RestPasswordScreen from "../../../components/Auth/ResetPasswordScreen"
import { usePostApiCall } from "@/hooks/usePostApi"
import { useState } from "react"
import { FORGOT_PASSWORD, VERIFY_RESET_PASSWORD } from "@/constant"
import { useRouter } from "next/navigation"
const page = () => {
    const Navigate = useRouter()
    const [Email, setEmail] = useState("")
    const [Error, setError] = useState("")

    const [ShowResetPasswordScreen, setRestPasswordScreen] = useState(false)
    //  defining the send forgot password
    const { postData: ForgotPasword, data: forgotpasswordata, loading: forgotpasswordloading } = usePostApiCall(null, "OTP has been sent to your email")
    // defining the verify reset password
    const { postData: VerifyResetPassword, loading: verifyRestPasswordLoading } = usePostApiCall(null, "Password changed successfully")
    //forgot password api call
    const ForgotPassowrdFunction = async () => {
        if (Email === "") {
            setError("Email is required")
        }

        //  calling the forgot password api
        const forgotPasswordSuccess = await ForgotPasword(FORGOT_PASSWORD, { email_id: Email })

        if (forgotPasswordSuccess?.detail) {
            setRestPasswordScreen(true)
        }
    }

    //  calling the reset password api
    const RestPassword = async (payload) => {
        let isPasswordResetted = await VerifyResetPassword(VERIFY_RESET_PASSWORD, payload)
        if (isPasswordResetted?.detail) {
            Navigate.push("/signin")
        }
    }

    return (
        <>
            {
                ShowResetPasswordScreen ? <RestPasswordScreen
                    userEmail={Email}
                    onResetPassword={RestPassword}
                    loading={verifyRestPasswordLoading} 
                    ForgotPassowrdFunction={ForgotPassowrdFunction}/> :
                    <section className="">
                        <Container>
                            <Row>
                                <Col lg="6" className="m-auto">
                                    <h3 className="text-center text-black mb-1 fw-bolder">Forgot Password</h3>
                                    <Form className="theme-form">

                                        <FormGroup>
                                            <Input
                                                type=""
                                                id="email"
                                                value={Email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                name="email_id"
                                                placeholder="Enter Email"
                                                required
                                                style={{ borderRadius: '8px' }}
                                                invalid={!!Error}
                                            />


                                            <FormFeedback>{Error}</FormFeedback>
                                            {/* <FormText className="mt-0" color="muted">
                                                We'll never share your email with anyone else.
                                            </FormText> */}
                                        </FormGroup>
                                        <Button
                                            color="danger"
                                            block
                                            onClick={ForgotPassowrdFunction}
                                            className="d-flex justify-content-center align-content-center mb-3"
                                            style={{
                                                borderRadius: '8px',
                                                padding: '10px',
                                                fontWeight: '600',
                                                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                                            }}
                                        >

                                            {
                                                forgotpasswordloading ? <Spinner size="sm"> ...loading</Spinner> : " Send OTP ➔"
                                            }
                                        </Button>

                                    </Form>
                                </Col>
                            </Row>
                        </Container>
                    </section>
            }
        </>

    )
}
export default page