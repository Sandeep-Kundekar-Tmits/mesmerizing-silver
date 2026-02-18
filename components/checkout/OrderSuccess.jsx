// import Link from "next/link"
// import { Col, Container, Media, Row } from "reactstrap"
// import { FaCheckCircle } from "react-icons/fa";
// const OrderSuccess = () => {

//     const cartItems = [
//         {
//             "id": 4,
//             "title": "belted top",
//             "description": "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using       Lorem Ipsum is that it has a more-or-less normal distribution of letters,It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters.",
//             "category": "Women",
//             "price": "98",
//             "new": "true",
//             "sale": "false",
//             "stock": 10,
//             "discount": "50",
//             "images": [
//                 {
//                     "__typename": "Images",
//                     "image_id": 411,
//                     "id": "4.1",
//                     "alt": "white",
//                     "src": "/assets/images/pro3/8.jpg"
//                 },
//                 {
//                     "__typename": "Images",
//                     "image_id": 412,
//                     "id": "4.2",
//                     "alt": "skyblue",
//                     "src": "/assets/images/pro3/7.jpg"
//                 }
//             ],
//             "qty": 1,
//             "total": 49
//         }
//     ]
//     return (
//         <>
//             <section className="section-b-space light-layout white-1">
//                 <Container fluid>
//                     <Row>
//                         <Col md="12">
//                             <div className="success-text">
//                             <FaCheckCircle  color="green" style={{width:"50px",height:"50px"}}/>
//                                 <h2>thank you</h2>
//                                 <p>Payment is successfully processsed and your order is on the way</p>
//                                 <p>Transaction ID:267676GHERT105467</p>

//                                 <Link href={`/`} className="btn btn-solid">
//                                     continue shopping
//                                 </Link>
//                             </div>
//                         </Col>
//                     </Row>
//                 </Container>
//             </section>

//             <section className="section-b-space">
//                 <Container fluid>
//                     <Row>
//                         <Col lg="6">
//                             <div className="product-order">
//                                 <h3>your order details</h3>

//                                 {cartItems.map((item, i) =>
//                                     <Row className="product-order-detail" key={i}>
//                                         <Col xs="3" >
//                                             <Media src={item.images[0].src} alt=""
//                                                 className="img-fluid blur-up lazyload" />
//                                         </Col>
//                                         <Col xs="3" className="order_detail">
//                                             <div>
//                                                 <h4>product name</h4>
//                                                 <h5>{item.title}</h5>
//                                             </div>
//                                         </Col>
//                                         <Col xs="3" className="order_detail">
//                                             <div>
//                                                 <h4>quantity</h4>
//                                                 <h5>{item.qty}</h5>
//                                             </div>
//                                         </Col>
//                                         <Col xs="3" className="order_detail">
//                                             <div>
//                                                 <h4>price</h4>
//                                                 <h5>{item.price}</h5>
//                                             </div>
//                                         </Col>
//                                     </Row>
//                                 )}
//                                 <div className="total-sec">
//                                     <ul>
//                                         <li>subtotal <span>{200}</span></li>
//                                     </ul>
//                                 </div>
//                                 <div className="final-total">
//                                     <h3>total <span>{200}</span></h3>
//                                 </div>
//                             </div>
//                         </Col>
//                         <Col lg="6">
//                             <Row className="order-success-sec">
//                                 <Col sm="6">
//                                     <h4>summery</h4>
//                                     <ul className="order-detail">
//                                         <li>order ID: 5563853658932</li>
//                                         <li>Order Date: October 22, 2023</li>
//                                         <li>Order Total: $907.28</li>
//                                     </ul>
//                                 </Col>
//                                 <Col sm="6">
//                                     <h4>Address</h4>
//                                     <ul className="order-detail">
//                                         <li>gerg harvell</li>
//                                         <li>568, suite ave.</li>
//                                         <li>Austrlia, 235153</li>
//                                         <li>Contact No. 987456321</li>
//                                     </ul>
//                                 </Col>
//                                 <Col sm="12" className="payment-mode">
//                                     <h4>payment method</h4>
//                                     <p>Pay on Delivery (Cash/Card). Cash on delivery (COD) available. Card/Net banking
//                                         acceptance subject to device availability.</p>
//                                 </Col>
//                                 {/* <Col md="12">
//                                     <div className="delivery-sec">
//                                         <h3>expected date of delivery</h3>
//                                         <h2>october 22, 2023</h2>
//                                     </div>
//                                 </Col> */}
//                             </Row>
//                         </Col>
//                     </Row>
//                 </Container>
//             </section>
//         </>
//     )
// }
// export default OrderSuccess

import React from "react";
import {
    Container,
    Row,
    Col,
    Card,
    CardBody,
    CardTitle,
    Table,
    Badge,
    Button
} from "reactstrap";
import {
    FaCheckCircle,
    FaGem,
    FaCreditCard,
    FaMapMarkerAlt,
    FaAward,
    FaShippingFast,
    FaRegClock,
    FaRegCheckCircle,
    FaHeadset,
    FaShieldAlt
} from "react-icons/fa";
import { GiPearlNecklace } from "react-icons/gi";
import { BsBoxSeam, BsGift } from "react-icons/bs";

const OrderSuccess = () => {
    const orderItems = [
        {
            id: 1,
            name: "Eternity Diamond Band",
            description: "18K White Gold, 0.5ct TW",
            price: 1850.00,
            quantity: 1,
            image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80"
        },
        {
            id: 2,
            name: "Pearl Drop Earrings",
            description: "South Sea Pearls, 14K Gold",
            price: 600.00,
            quantity: 1,
            image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80"
        },
        {
            id: 3,
            name: "Pearl Drop Earrings",
            description: "South Sea Pearls, 14K Gold",
            price: 600.00,
            quantity: 1,
            image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80"
        },
        {
            id: 4,
            name: "Pearl Drop Earrings",
            description: "South Sea Pearls, 14K Gold",
            price: 600.00,
            quantity: 1,
            image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80"
        }
    ];

    const orderTotal = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shippingCost = 25.00;
    const insuranceCost = 49.00;
    const grandTotal = orderTotal + shippingCost + insuranceCost;

    return (
        <Container className="py-1 px-md-5" style={{ maxWidth: '1400px' }}>
            {/* Premium Header */}
            <Row className="mb-2 text-center">
                <Col>
                    <div className="d-flex justify-content-center align-items-center mb-3">
                        <GiPearlNecklace size={42} className="text-gold me-3" />
                        <div className="text-start">
                            <h2 className="fw-light mb-0 text-danger" style={{ letterSpacing: '2px' }}>Mesmerizing Silver</h2>
                        </div>
                    </div>
                    <div className="position-relative mb-0">
                        <hr className="border-top-2 border-gold opacity-25" />
                        <div className="position-absolute top-0 start-50 translate-middle bg-white p-1 rounded-circle shadow-sm">
                            <FaCheckCircle size={48} className="text-success" />
                        </div>
                    </div>
                    <h3 className="fw-light mt-4 mb-2" style={{ letterSpacing: '1px' }}>Your Order is Confirmed</h3>
                    <p className="text-muted mb-0">We've sent the details to <span className="text-dark">jane.smith@example.com</span></p>
                </Col>
            </Row>

            {/* Main Content */}
            <Row className="g-2 mb-2">
                <Col md={12} style={{ height: "100px" }}>
                    <Card className="border shadow-sm h-100 p-0">
                        <CardBody className="p-3">
                            <div className="d-flex align-items-center mb-2">
                                <FaMapMarkerAlt className="text-gold me-2" size={18} />
                                <h6 className="mb-0" style={{ letterSpacing: '0.5px' }}>Shipping to: Jane Smith, San Francisco, CA</h6>
                            </div>
                            <small className="text-muted">456 Oak St #3b, 94102 • (123) 456-7890</small>
                        </CardBody>
                    </Card>
                </Col>
                {/* Order Summary */}
                <Col lg={12}>
                    <Card className="border shadow-sm h-100">
                        <CardBody className="p-4">
                            <div className="d-flex justify-content-between align-items-center mb-4 pb-2 border-bottom">
                                <CardTitle tag="h5" className="mb-0 d-flex align-items-center">
                                    <FaGem className="text-gold me-2" />
                                    <span style={{ letterSpacing: '0.5px' }}>Order Summary</span>
                                </CardTitle>
                                <Badge color="light" className="text-dark small" style={{ backgroundColor: '#f8f9fa' }}>
                                    Order #JL-024125478956
                                </Badge>
                            </div>

                            {/* Jewelry Items */}
                            <div className="mb-4">
                                {orderItems.map((item, index) => (
                                    <div
                                        key={item.id}
                                        className={`d-flex mb-3 ${index !== orderItems.length - 1 ? 'pb-3 border-bottom' : ''}`}
                                    >
                                        <div className="me-3" style={{ width: '80px', flexShrink: 0 }}>
                                            <div className="rounded overflow-hidden" style={{
                                                width: '80px',
                                                height: '80px',
                                                background: '#f8f9fa',
                                                backgroundImage: `url(${item.image})`,
                                                backgroundSize: 'cover',
                                                backgroundPosition: 'center',
                                                boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                                            }}></div>
                                        </div>
                                        <div className="flex-grow-1">
                                            <h6 className="mb-1" style={{ fontWeight: '500' }}>{item.name}</h6>
                                            <p className="mb-2 small text-muted">{item.description}</p>
                                            <div className="d-flex justify-content-between align-items-center">
                                                <span className="text-gold fw-bold">${item.price.toFixed(2)}</span>
                                                <span className="text-muted small">Qty: {item.quantity}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="rounded bg-light p-3" style={{ border: '1px solid rgba(181, 154, 97, 0.2)' }}>
                                <Table borderless size="sm" className="mb-0">
                                    <tbody>
                                        <tr>
                                            <td className="py-1"><small className="text-muted">Subtotal</small></td>
                                            <td className="text-end py-1"><small>${orderTotal.toFixed(2)}</small></td>
                                        </tr>
                                        <tr>
                                            <td className="py-1"><small className="text-muted">Shipping</small></td>
                                            <td className="text-end py-1"><small>${shippingCost.toFixed(2)}</small></td>
                                        </tr>
                                        <tr>
                                            <td className="py-1"><small className="text-muted">Insurance</small></td>
                                            <td className="text-end py-1"><small>${insuranceCost.toFixed(2)}</small></td>
                                        </tr>
                                        <tr className="border-top-2 border-gold">
                                            <td className="pt-2"><strong>Total</strong></td>
                                            <td className="text-end pt-2">
                                                <span className="fs-5 fw-bold text-gold">${grandTotal.toFixed(2)}</span>
                                            </td>
                                        </tr>
                                    </tbody>
                                </Table>
                            </div>

                        </CardBody>
                    </Card>
                </Col>
            </Row>



            {/* CSS for custom elements */}
            <style>{`
        .text-gold { color: #b59a61; }
        .bg-gold { background-color: #b59a61; }
        .bg-light-gold { background-color: rgba(181, 154, 97, 0.05); }
        .border-gold { border-color: #b59a61 !important; }
        .btn-gold {
          color: white;
          background-color: #b59a61;
          border-color: #b59a61;
        }
        .btn-gold:hover {
          background-color: #9e8552;
          border-color: #9e8552;
        }
        .btn-outline-gold {
          color: #b59a61;
          border-color: #b59a61;
        }
        .btn-outline-gold:hover {
          color: #fff;
          background-color: #b59a61;
          border-color: #b59a61;
        }
        .timeline {
          display: flex;
          justify-content: space-between;
          position: relative;
          padding-bottom: 10px;
        }
        .timeline:before {
          content: '';
          position: absolute;
          top: 15px;
          left: 0;
          right: 0;
          height: 2px;
          background: #ddd;
          z-index: 1;
        }
        .timeline-step {
          flex: 1;
          text-align: center;
          position: relative;
          z-index: 2;
        }
        .timeline-step-active .circle {
          background-color: #b59a61 !important;
          color: white !important;
        }
        .timeline-step-active .timeline-label {
          color: #b59a61;
          font-weight: 500;
        }
        .circle {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: #f5f5f5;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 5px;
          font-size: 0.8rem;
        }
        .timeline-label {
          font-size: 0.75rem;
          color: #6c757d;
        }
        .border-top-2 {
          border-top-width: 2px !important;
        }
      `}</style>
        </Container>
    );
};

export default OrderSuccess;