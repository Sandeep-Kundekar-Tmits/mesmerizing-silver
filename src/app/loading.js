'use client';
import {
    Container,
    Row,
    Col,
    Navbar,
    NavbarBrand,
    Nav,
    NavItem,
    Button,
    Input,
    InputGroup,
    Card,
    CardBody,
} from "reactstrap";

const SkeletonLoader = ({ width, height = "1rem", style = {} }) => (
    <div
        className="skeleton-loader skeleton-text"
        style={{ width, height, borderRadius: "4px", backgroundColor: "#e0e0e0", ...style }}
    ></div>
);
export default function loader() {
    return (
        <>
            <style>
                {`
          .skeleton-loader {
            animation: shimmer 1.5s infinite linear;
            background: linear-gradient(to right, #eeeeee 8%, #dddddd 18%, #eeeeee 33%);
            background-size: 800px 104px;
            position: relative;
            overflow: hidden;
          }
          @keyframes shimmer {
            0% {
              background-position: -800px 0;
            }
            100% {
              background-position: 800px 0;
            }
          }
          .nav-contact {
            font-size: 0.875rem;
            color: white;
            background-color: #7b1f1f;
            padding: 0.2rem 0.5rem;
          }
          .nav-contact a {
            color: white;
            text-decoration: none;
          }
          .navbar-nav > li > a {
            cursor: pointer;
          }
          .card-skeleton-image {
            width: 100%;
            height: 180px;
            border-radius: 6px;
            margin-bottom: 0.8rem;
          }
          .icon-skeleton {
            width: 60px;
            height: 60px;
            border-radius: 8px;
            margin-bottom: 0.4rem;
          }
          .btn-skeleton {
            width: 90px;
            height: 26px;
            border-radius: 15px;
            margin: 0 auto;
            display: block;
          }
          `}
            </style>

            {/* Top Contact bar */}
            {/* <div className="nav-contact d-flex justify-content-end align-items-center px-3">
          <span>Call Us: 123 - 456 - 7890</span>
        </div> */}

            {/* Navbar */}
            {/* <Navbar color="light" light expand="md" className="py-3">
          <Container>
            <NavbarBrand href="/">
              <SkeletonLoader width="180px" height="40px" />
            </NavbarBrand>
            <Nav className="ms-auto" navbar>
              {["Necklace", "Finger Rings", "Clutches", "Challa", "Bangles"].map(
                (item, idx) => (
                  <NavItem key={idx} className="mx-2">
                    <SkeletonLoader width="80px" height="20px" />
                  </NavItem>
                )
              )}
            </Nav>
            <Nav navbar className="ms-3 d-flex align-items-center gap-3">
              <SkeletonLoader width="25px" height="25px" style={{ borderRadius: "50%" }} />
              <SkeletonLoader width="25px" height="25px" style={{ borderRadius: "50%" }} />
              <SkeletonLoader width="25px" height="25px" style={{ borderRadius: "50%" }} />
            </Nav>
          </Container>
        </Navbar> */}

            {/* Hero Section */}
            <Container fluid className="my-3">
                <Row className="align-items-center">
                    <Col md={12}>
                        <SkeletonLoader width="100%" height="280px" style={{ borderRadius: "6px" }} />
                    </Col>
                </Row>

                <Row className="mt-2">
                    <Col md={5}>
                        <SkeletonLoader width="100%" height="250px" />
                    </Col>
                    <Col md={7}>
                        <SkeletonLoader width="100%" height="250px" />
                    </Col>
                </Row>

                <Row className="mt-2">
                    <Col md={7}>
                        <SkeletonLoader width="100%" height="250px" />
                    </Col>
                    <Col md={5}>
                        <SkeletonLoader width="100%" height="250px" />
                    </Col>
                </Row>
            </Container>

            {/* Featured Collections grid */}
            <Container>
                <Row className="g-3 mb-5">
                    {[...Array(7)].map((_, idx) => (
                        <Col
                            key={idx}
                            xs={12}
                            sm={idx === 0 || idx === 3 || idx === 5 ? 6 : 4}
                            md={idx === 0 || idx === 3 || idx === 5 ? 6 : 3}
                        >
                            <SkeletonLoader className="card-skeleton-image" />
                            <SkeletonLoader width="70%" height="20px" style={{ marginBottom: "8px" }} />
                        </Col>
                    ))}
                </Row>
            </Container>

            {/* Icon Categories */}
            <Container className="mb-5">
                <Row className="justify-content-center text-center gx-5 gy-4">
                    {["Necklace", "New Category", "Finger Rings", "Challa", "Clutches"].map(
                        (cat, i) => (
                            <Col xs={6} sm={4} md={2} key={i}>
                                <SkeletonLoader className="icon-skeleton" />
                                <SkeletonLoader className="btn-skeleton" />
                            </Col>
                        )
                    )}
                </Row>
            </Container>

            {/* Multiple Product Sections */}
            <Container>
                {["Top Collections", "Neck Pieces", "Ear Jewellery"].map((sectionTitle, idx) => (
                    <div key={idx} className="mb-5">
                        <h5 style={{ color: "#6f0f0f", fontWeight: "bold", marginBottom: "1.5rem" }}>
                            <SkeletonLoader width="150px" height="28px" />
                        </h5>
                        <Row className="g-4">
                            {[...Array(4)].map((_, i2) => (
                                <Col xs={6} sm={4} md={3} key={i2}>
                                    <Card>
                                        <SkeletonLoader
                                            className="card-skeleton-image"
                                            style={{ margin: "0.5rem" }}
                                        />
                                        <CardBody>
                                            <SkeletonLoader width="60%" height="18px" style={{ marginBottom: "10px" }} />
                                            <SkeletonLoader width="40%" height="18px" />
                                        </CardBody>
                                    </Card>
                                </Col>
                            ))}
                        </Row>
                    </div>
                ))}
            </Container>

            {/* Banner below products */}
            <Container className="mb-5 text-center">
                <SkeletonLoader width="80%" height="120px" style={{ margin: "auto", borderRadius: "10px" }} />
            </Container>

            {/* Services section */}
            <Container className="mb-5">
                <Row className="text-center g-4">
                    {[1, 2, 3, 4].map((_, i) => (
                        <Col key={i} xs={6} md={3}>
                            <SkeletonLoader width="60px" height="60px" style={{ margin: "auto", borderRadius: "8px" }} />
                            <SkeletonLoader width="80%" height="20px" style={{ margin: "10px auto 0 auto" }} />
                            <SkeletonLoader width="75%" height="14px" style={{ margin: "6px auto 0 auto" }} />
                        </Col>
                    ))}
                </Row>
            </Container>

            {/* Instagram feed */}
            <Container className="mb-4">
                <Row className="g-2 justify-content-center">
                    {[...Array(6)].map((_, i) => (
                        <Col xs={4} sm={2} key={i}>
                            <SkeletonLoader width="100%" height="100px" style={{ borderRadius: "8px" }} />
                        </Col>
                    ))}
                </Row>
            </Container>

            {/* Newsletter subscription */}
            <Container className="py-4 text-center border-top border-bottom mb-4">
                <p style={{ marginBottom: "0.5rem" }}>
                    <SkeletonLoader width="280px" height="20px" style={{ margin: "auto" }} />
                </p>
                <InputGroup style={{ maxWidth: "360px", margin: "auto" }}>
                    <Input placeholder="Enter your email" disabled />
                    <Button color="danger" disabled style={{ width: "100px" }}>
                        <SkeletonLoader width="60px" height="20px" />
                    </Button>
                </InputGroup>
            </Container>

            {/* Footer */}
            <footer className="bg-light pt-5 pb-3 mt-4">
                <Container>
                    <Row>
                        <Col md={3} className="mb-4">
                            <SkeletonLoader width="150px" height="40px" />
                            <SkeletonLoader width="80%" height="14px" style={{ margin: "10px 0" }} />
                            <SkeletonLoader width="60%" height="14px" style={{ margin: "7px 0" }} />
                            <SkeletonLoader width="70%" height="14px" style={{ margin: "7px 0" }} />
                            <SkeletonLoader width="90%" height="14px" style={{ margin: "7px 0" }} />
                        </Col>
                        <Col md={3} className="mb-4">
                            <SkeletonLoader width="100px" height="25px" style={{ marginBottom: "1rem" }} />
                            {[...Array(4)].map((_, i) => (
                                <SkeletonLoader
                                    key={i}
                                    width="70%"
                                    height="16px"
                                    style={{ margin: "10px 0" }}
                                />
                            ))}
                        </Col>
                        <Col md={3} className="mb-4">
                            <SkeletonLoader width="130px" height="25px" style={{ marginBottom: "1rem" }} />
                            {[...Array(4)].map((_, i) => (
                                <SkeletonLoader
                                    key={i}
                                    width="70%"
                                    height="16px"
                                    style={{ margin: "10px 0" }}
                                />
                            ))}
                        </Col>
                        <Col md={3} className="mb-4">
                            <SkeletonLoader width="90px" height="25px" style={{ marginBottom: "1rem" }} />
                            {[...Array(4)].map((_, i) => (
                                <SkeletonLoader
                                    key={i}
                                    width="60%"
                                    height="16px"
                                    style={{ margin: "10px 0" }}
                                />
                            ))}
                        </Col>
                    </Row>
                    <div className="text-center mt-3" style={{ fontSize: "0.875rem", color: "#7b1f1f" }}>
                        <SkeletonLoader width="250px" height="18px" style={{ margin: "auto" }} />
                    </div>
                </Container>
            </footer>
        </>
    );
}
