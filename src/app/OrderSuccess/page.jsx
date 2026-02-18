"use client"
import React, { useEffect, useState } from "react";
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
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { BASE_URL } from "@/constant";

const OrderSuccess = () => {
    const [data, setData] = useState(null)
    const { SuccessData } = useSelector((state) => state.SuccessOrderData)
    const router = useRouter();
    // Always scroll to top on mount
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    }, []);
    useEffect(() => {
        // wait until Redux actually provides a value
        if (SuccessData === undefined) return;

        if (SuccessData) {
            setData(SuccessData?.data);
        } else {
            router.push("/cart");
        }
    }, [SuccessData, router]);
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
                    <p className="text-muted mb-0">Payment Status: <span className="text-success">{data?.payment_status}</span></p>
                </Col>
            </Row>

            {/* Main Content */}
            <Row className="g-2 mb-2">
                <Col md={12} style={{ height: "100%" }}>
                    <Card className="border shadow-sm h-100 p-0">
                        <CardBody className="p-3">
                            <div className="d-flex align-items-center mb-2">
                                <FaMapMarkerAlt className="text-gold me-2" size={18} />
                                <h6 className="mb-0" style={{ letterSpacing: '0.5px' }}>
                                    Shipping to: {data?.order.customer_profile?.full_name}, {data?.order.customer_profile?.city}, {data?.order.customer_profile?.state}   {data?.order?.customer_profile?.address}, {data?.order?.customer_profile?.pincode} •
                                ({data?.order?.customer_profile.phone_code}) {data?.order?.customer_profile.phone_number}
                                </h6>
                            </div>
                            {/* <small className="text-muted">
                                {data?.order?.customer_profile?.address}, {data?.order?.customer_profile?.pincode} •
                                ({data?.order?.customer_profile.phone_code}) {data?.order?.customer_profile.phone_number}
                            </small> */}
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
                                    Order #{data?.order.id}
                                </Badge>
                            </div>

                            {/* Jewelry Items */}
                            <div className="mb-4">
                                {data?.order?.order_items?.map((item, index) => (
                                    <div
                                        key={item?.id}
                                        className={`d-flex mb-3 ${index !== data?.order?.order_items?.length - 1 ? 'pb-3 border-bottom' : ''}`}
                                    >
                                        <div className="me-3" style={{ width: '80px', flexShrink: 0 }}>
                                            <img
                                                src={typeof item?.product_images?.name === "string" ? `${BASE_URL}/${item?.product_images?.name}` : null || ''}
                                                alt="Product"
                                                className="rounded overflow-hidden"
                                                style={{
                                                    width: '80px',
                                                    height: '80px',
                                                    objectFit: 'cover',
                                                    objectPosition: 'center',
                                                    backgroundColor: '#f8f9fa',
                                                    boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
                                                }}
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src = ''; // Or set a fallback image
                                                    e.target.style.backgroundColor = '#f8f9fa';
                                                }}
                                            />
                                        </div>
                                        <div className="flex-grow-1">
                                            <h6 className="mb-1" style={{ fontWeight: '500' }}>{item?.product_name}</h6>
                                            {/* <p className="mb-2 small text-muted">Product Code: {item?.product_slug}</p> */}
                                            <div className="d-flex justify-content-between align-items-center">
                                                {/* <span className="text-gold fw-bold">₹{item?.inr_amount.toFixed(2)}</span> */}
                                                <span className="text-muted small">Qty: {item?.quantity}</span>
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
                                            <td className="text-end py-1"><small>₹{data?.order?.sub_total_amt.toFixed(2)}</small></td>
                                        </tr>
                                        <tr>
                                            <td className="py-1"><small className="text-muted">Shipping</small></td>
                                            <td className="text-end py-1"><small>₹{data?.order?.shipping_amt.toFixed(2)}</small></td>
                                        </tr>
                                        {data?.order?.coupon_amt > 0 && (
                                            <tr>
                                                <td className="py-1"><small className="text-muted">Coupon Discount</small></td>
                                                <td className="text-end py-1"><small>-₹{data?.order?.coupon_amt.toFixed(2)}</small></td>
                                            </tr>
                                        )}
                                        <tr className="border-top-2 border-gold">
                                            <td className="pt-2"><strong>Total</strong></td>
                                            <td className="text-end pt-2">
                                                <span className="fs-5 fw-bold text-gold">₹{data?.order?.total_amount.toFixed(2)}</span>
                                            </td>
                                        </tr>
                                        {/* <tr>
                                            <td colSpan="2" className="pt-2 text-end">
                                                <small className="text-muted">Transaction ID: {data?.transaction_id}</small>
                                            </td>
                                        </tr> */}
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