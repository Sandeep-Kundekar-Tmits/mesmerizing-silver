import React, { useState, useMemo, useEffect } from "react";
import {
    Table,
    Collapse,
    Badge,
    Row,
    Col,
    Card,
    CardBody,
    Input,
    Button,
    FormGroup,
    Label,
    InputGroup,
    InputGroupText,
    Spinner,
} from "reactstrap";
import { FaArrowDown, FaArrowUp, FaBoxOpen, FaSearch } from "react-icons/fa";
import { MdOutlinePayments } from "react-icons/md";
import { HiOutlineUserCircle } from "react-icons/hi2";

const OrderTable = ({ orders, totalCount = 0, handleLoadMore, loadingMore }) => {
    // initial orders
    const [expandedRows, setExpandedRows] = useState({});
    const [searchQuery, setSearchQuery] = useState("");


    const statusColors = {
        "placed": "primary",
        "processing": "info",
        "shipped": "secondary",
        "delivered": "success",
        "pending": "warning",
        "failed": "danger",
        "canceled": "light"
    };

    const toggleRow = (orderId) => {
        setExpandedRows((prev) => ({
            ...prev,
            [orderId]: !prev[orderId],
        }));
    };

    const handleSearchChange = (e) => {
        setSearchQuery(e.target.value);
    };

    const filteredOrders = useMemo(() => {
        if (!searchQuery) return orders;
        return orders.filter(
            (order) =>
                order?.customer_details?.full_name?.toLowerCase()?.includes(searchQuery?.toLowerCase())
        );
    }, [orders, searchQuery]);



    return (
        <Card className="border-0">
            <CardBody className="p-2 border-0">
                <Row>
                    <Col md={6}>
                        <InputGroup>
                            <InputGroupText className="bg-white">
                                <FaSearch className="text-muted" />
                            </InputGroupText>
                            <Input
                                type="text"
                                className="border-start-0"
                                placeholder="Search by Order ID or Customer Name..."
                                value={searchQuery}
                                onChange={handleSearchChange}
                                style={{ borderRadius: "0 .25rem .25rem 0" }}
                            />
                        </InputGroup>
                    </Col>
                    <Col md={6} className="d-flex justify-content-end align-items-center">
                        <FormGroup className="mb-0 d-flex align-items-center">
                            <Label className="mb-0 text-muted small">
                                Showing {filteredOrders.length} orders
                            </Label>
                        </FormGroup>
                    </Col>
                </Row>

                <div className="table-responsive mt-4 border">
                    <div style={{ maxHeight: "60vh", overflowY: "auto" }}>
                        <Table
                            hover
                            className="align-middle mb-0"
                            style={{ tableLayout: "fixed", minWidth: "800px" }}
                        >
                            {/* ==== Table Head ==== */}
                            <thead
                                className="table-light"
                                style={{ position: "sticky", top: 0, zIndex: 2 }}
                            >
                                <tr>
                                    <th style={{ width: "10%" }}>Order ID</th>
                                    <th style={{ width: "10%" }}>Customer</th>
                                    <th style={{ width: "15%" }}>Total</th>
                                    <th style={{ width: "15%" }}>Payment Status</th>
                                    <th style={{ width: "10%" }} className="text-center">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            {/* ==== Table Body ==== */}
                            <tbody>
                                {filteredOrders.length > 0 ? (
                                    filteredOrders.map((order) => (
                                        <React.Fragment key={order.id}>
                                            <tr>
                                                <td>
                                                    <span className="fw-bold text-primary">#{order.id}</span>
                                                </td>
                                                <td>{order.customer_details.full_name}</td>
                                                <td className="fw-semibold text-success">
                                                    ₹{order?.total_amount}
                                                </td>
                                                <td>
                                                    <Badge
                                                        color={statusColors[order.status] || "secondary"}
                                                        pill
                                                        className="px-3 py-2"
                                                    >
                                                        {order.status}
                                                    </Badge>
                                                </td>
                                                <td className="text-center">
                                                    <Button
                                                        color=""
                                                        className="rounded border-0 bg-transparent"
                                                        size="sm"
                                                        onClick={() => toggleRow(order.id)}
                                                    >
                                                        {expandedRows[order.id] ? <FaArrowDown /> : <FaArrowUp />}
                                                    </Button>
                                                </td>
                                            </tr>

                                            {/* ==== Expandable Row ==== */}
                                            <tr className="p-0 border-0">
                                                <td colSpan={5} className="p-0 border-0">
                                                    <Collapse isOpen={expandedRows[order.id]}>
                                                        <Card className="border-0 shadow-sm rounded-0">
                                                            <CardBody className="bg-light">
                                                                {/* ---- Order Items ---- */}
                                                                <h6 className="fw-bold mb-3 d-flex align-items-center text-primary">
                                                                    <FaBoxOpen className="me-2" /> Order Items
                                                                </h6>
                                                                <div className="table-responsive mb-4">
                                                                    <Table
                                                                        size="sm"
                                                                        hover
                                                                        className="align-middle"
                                                                    >
                                                                        <thead>
                                                                            <tr>
                                                                                <th style={{ width: "40%" }}>Id</th>
                                                                                <th
                                                                                    style={{ width: "15%" }}
                                                                                    className="text-center"
                                                                                >
                                                                                    Quantity
                                                                                </th>
                                                                                <th style={{ width: "45%" }}>Images</th>
                                                                            </tr>
                                                                        </thead>
                                                                        <tbody>
                                                                            {order.order_items.map((item) => (
                                                                                <tr key={item.id}>
                                                                                    <td>
                                                                                        <small className="text-muted">
                                                                                            ID: {item.id}
                                                                                        </small>
                                                                                    </td>
                                                                                    <td className="text-center">
                                                                                        {item.quantity}
                                                                                    </td>
                                                                                    <td>
                                                                                        <div className="d-flex flex-wrap gap-2">
                                                                                            {item.product_images.map((img, idx) => (
                                                                                                <div
                                                                                                    key={idx}
                                                                                                    className="border rounded p-1 bg-white shadow-sm"
                                                                                                    style={{
                                                                                                        width: "55px",
                                                                                                        height: "55px",
                                                                                                        overflow: "hidden",
                                                                                                    }}
                                                                                                >
                                                                                                    <img
                                                                                                        src={img.name}
                                                                                                        alt={img.alt_text || "product"}
                                                                                                        className="img-fluid rounded"
                                                                                                        style={{
                                                                                                            width: "100%",
                                                                                                            height: "100%",
                                                                                                            objectFit: "cover",
                                                                                                            transition:
                                                                                                                "transform 0.3s ease",
                                                                                                        }}
                                                                                                        onMouseOver={(e) =>
                                                                                                        (e.currentTarget.style.transform =
                                                                                                            "scale(1.1)")
                                                                                                        }
                                                                                                        onMouseOut={(e) =>
                                                                                                        (e.currentTarget.style.transform =
                                                                                                            "scale(1)")
                                                                                                        }
                                                                                                    />
                                                                                                </div>
                                                                                            ))}
                                                                                        </div>
                                                                                    </td>
                                                                                </tr>
                                                                            ))}
                                                                        </tbody>
                                                                    </Table>
                                                                </div>

                                                                {/* ---- Customer Details ---- */}
                                                                <h6 className="fw-bold mb-3 text-success d-flex align-items-center">
                                                                    <HiOutlineUserCircle className="me-2" /> Customer
                                                                    Details
                                                                </h6>
                                                                <Row className="mb-4">
                                                                    <Col md={6}>
                                                                        <p className="mb-1">
                                                                            <strong>Name:</strong>{" "}
                                                                            {order.customer_details.full_name}
                                                                        </p>
                                                                        <p className="mb-1">
                                                                            <strong>Phone:</strong>{" "}
                                                                            {order.customer_details.phone_code}{" "}
                                                                            {order.customer_details.phone_number}
                                                                        </p>
                                                                        {order.customer_details.alt_phone_number && (
                                                                            <p className="mb-1">
                                                                                <strong>Alt Phone:</strong>{" "}
                                                                                {order.customer_details.alt_phone_code}{" "}
                                                                                {order.customer_details.alt_phone_number}
                                                                            </p>
                                                                        )}
                                                                        <p className="mb-1">
                                                                            <strong>Address Type:</strong>{" "}
                                                                            {order.customer_details.address_type}
                                                                        </p>
                                                                    </Col>
                                                                    <Col md={6}>
                                                                        <p className="mb-1">
                                                                            <strong>Address:</strong>{" "}
                                                                            {order.customer_details.address},{" "}
                                                                            {order.customer_details.landmark}
                                                                        </p>
                                                                        <p className="mb-1">
                                                                            <strong>City:</strong>{" "}
                                                                            {order.customer_details.city}
                                                                        </p>
                                                                        <p className="mb-1">
                                                                            <strong>State:</strong>{" "}
                                                                            {order.customer_details.state}
                                                                        </p>
                                                                        <p className="mb-1">
                                                                            <strong>Pincode:</strong>{" "}
                                                                            {order.customer_details.pincode}
                                                                        </p>
                                                                        <p className="mb-1">
                                                                            <strong>Country:</strong>{" "}
                                                                            {order.customer_details.country}
                                                                        </p>
                                                                    </Col>
                                                                </Row>

                                                                {/* ---- Payment Details ---- */}
                                                                {order?.payment_data &&
                                                                    Object.keys(order.payment_data).length > 0 && (
                                                                        <>
                                                                            <h6 className="fw-bold mb-3 text-danger d-flex align-items-center">
                                                                                <MdOutlinePayments className="me-2" /> Payment
                                                                                Info
                                                                            </h6>
                                                                            <Row>
                                                                                <Col md={6}>
                                                                                    <p className="mb-1">
                                                                                        <strong>Gateway:</strong>{" "}
                                                                                        {order.payment_data.gateway}
                                                                                    </p>
                                                                                    <p className="mb-1">
                                                                                        <strong>Method:</strong>{" "}
                                                                                        {order.payment_data.method}
                                                                                    </p>
                                                                                    <p className="mb-1">
                                                                                        <strong>Status:</strong>{" "}
                                                                                        <Badge
                                                                                            color={
                                                                                                order.payment_data.payment_status ===
                                                                                                    "completed"
                                                                                                    ? "success"
                                                                                                    : "warning"
                                                                                            }
                                                                                            className="px-2"
                                                                                        >
                                                                                            {order.payment_data.payment_status}
                                                                                        </Badge>
                                                                                    </p>
                                                                                    <p className="mb-1">
                                                                                        <strong>Transaction ID:</strong>{" "}
                                                                                        {order.payment_data.transaction_id}
                                                                                    </p>
                                                                                    <p className="mb-1">
                                                                                        <strong>Created At:</strong>{" "}
                                                                                        {new Date(
                                                                                            order.payment_data.created_at
                                                                                        ).toLocaleString()}
                                                                                    </p>
                                                                                </Col>
                                                                                <Col md={6}>
                                                                                    <p className="mb-1 fw-semibold text-success">
                                                                                        <strong>Amount Paid:</strong> ₹
                                                                                        {order?.payment_data.amount_paid?.toFixed(
                                                                                            2
                                                                                        )}
                                                                                    </p>
                                                                                    <p className="mb-1">
                                                                                        <strong>Card:</strong>{" "}
                                                                                        {order.payment_data.card_network} (
                                                                                        {order.payment_data.card_type})
                                                                                    </p>
                                                                                    <p className="mb-1">
                                                                                        <strong>Issuer:</strong>{" "}
                                                                                        {order.payment_data.card_issuer}
                                                                                    </p>
                                                                                    <p className="mb-1">
                                                                                        <strong>Last 4 Digits:</strong>{" "}
                                                                                        {order.payment_data.card_last4}
                                                                                    </p>
                                                                                    <p className="mb-1">
                                                                                        <strong>Email:</strong>{" "}
                                                                                        {order.payment_data.email}
                                                                                    </p>
                                                                                    <p className="mb-1">
                                                                                        <strong>Contact:</strong>{" "}
                                                                                        {order.payment_data.contact}
                                                                                    </p>
                                                                                </Col>
                                                                            </Row>
                                                                        </>
                                                                    )}
                                                            </CardBody>
                                                        </Card>
                                                    </Collapse>
                                                </td>
                                            </tr>
                                        </React.Fragment>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="text-center py-5">
                                            <FaBoxOpen
                                                className="text-muted"
                                                style={{ width: "80px", height: "70px" }}
                                            />
                                            <p className="lead text-muted">No orders found.</p>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </Table>
                    </div>
                </div>

                {/* ---- Load More Button ---- */}
                {
                    totalCount > orders?.results && <div className="d-flex justify-content-center mt-3">
                        <Button color="secondary" onClick={handleLoadMore} disabled={loadingMore}>
                            {loadingMore ? <Spinner size="sm" /> : "Load More"}
                        </Button>
                    </div>
                }

            </CardBody>
        </Card>
    );
};

export default OrderTable;
