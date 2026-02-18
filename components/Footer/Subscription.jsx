import { useState } from "react"
import { Button, Col, Container, Form, Input, Row } from "reactstrap"
import "animate.css" // 👈 Add this for animations
import { usePostApiCall } from "@/hooks/usePostApi"
import { SUBSCRIBE_USER } from "@/constant"

const Subscription = () => {
    const [email, setEmail] = useState("")
    const [success, setSuccess] = useState(false)


    //  defining the subscription api
    const { postData: SubscribeUser, loading } = usePostApiCall()
    const handleSubmit = async (e) => {
        e.preventDefault()

        if (email.trim() === "") return
        //  api call for the subscribe
        let isSubscribe = await SubscribeUser(SUBSCRIBE_USER, {
            email_id: email
        })

        if (isSubscribe.message) {
            setSuccess(true)
        }


        // Hide message and reset after 3s
        setTimeout(() => {
            setSuccess(false)
            setEmail("")
        }, 3000)
    }

    return (
        <div>
            <Container fluid={true} className="border-bottom" >
                <section className="small-section" style={{ padding: success && "0px" }} >
                    <Row className="d-flex align-items-center p-0 m-0 bg-transparent">
                        {success ? (
                            <Col xs="12" className="text-center">
                                <div className="p-4 bg-white m-0 w-100 ">
                                    {/* Success Icon */}
                                    <div className="mb-3">
                                        <span
                                            className="d-inline-flex align-items-center justify-content-center rounded-circle bg-danger text-white shadow"
                                            style={{ width: "70px", height: "70px", fontSize: "34px" }}
                                        >
                                            ✓
                                        </span>
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-danger fw-bold mb-2">
                                        Subscription Successful 🎉
                                    </h3>

                                    {/* Subtitle */}
                                    <p className="text-muted mb-1">
                                        Thank you for subscribing to <strong>Mesmerizing Silver</strong>.
                                    </p>
                                    <p className="text-secondary small mb-0">
                                        You’ll now receive the latest updates, offers & trends directly in your inbox.
                                    </p>
                                </div>
                            </Col>
                        ) : (
                            <>
                                <Col lg="6">
                                    <div className="subscribe">
                                        <div>
                                            <h4 className="mb-0">KNOW IT ALL FIRST!</h4>
                                            <p>
                                                Never Miss Anything From Mesmerizing Silver By Signing Up To
                                                Our Newsletter.
                                            </p>
                                        </div>
                                    </div>
                                </Col>
                                <Col lg="6">
                                    <Form className="form-inline subscribe-form" onSubmit={handleSubmit}>
                                        <div className="mx-sm-3">
                                            <Input
                                                type="email"
                                                className="form-control border"
                                                placeholder="Enter your email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                            />
                                        </div>
                                        <Button type="submit" className="btn btn-solid" disabled={loading}>
                                            {
                                                loading ? "Subscribing..." : "Subscribe"
                                            }
                                        </Button>
                                    </Form>
                                </Col>
                            </>
                        )}
                    </Row>
                </section>
            </Container>
        </div>
    )
}

export default Subscription
