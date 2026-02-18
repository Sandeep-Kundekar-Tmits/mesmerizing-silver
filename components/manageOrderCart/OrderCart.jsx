import React, { useState } from "react";
import { Row, Col, Badge, Button, Collapse } from "reactstrap";
import { MdArrowRight, MdDownload } from "react-icons/md";
import { FaMapMarkerAlt, FaInfoCircle, FaCity } from "react-icons/fa";
import { BASE_URL } from "@/constant";

function AddressCard({ customerProfile }) {
  const { address, landmark, additional_info, city, state, pincode, country } =
    customerProfile || {};

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "8px",
        padding: "12px",
        backgroundColor: "#f9fafb",
        borderRadius: "8px",
        border: "1px solid #e2e8f0",
        width:"320px"
      }}
    >
      {/* Address */}
      <div style={{ display: "flex", gap: "8px" }}>
        <FaMapMarkerAlt
          style={{ color: "#6E1E10", fontSize: "18px", marginTop: "2px" }}
        />
        <div>
          {address && <div style={{ fontWeight: "500" }}>{address}</div>}
          {landmark && (
            <div style={{ fontSize: "0.875rem", color: "#64748b" }}>
              Near {landmark}
            </div>
          )}
        </div>
      </div>

      {/* Additional Info */}
      {additional_info && (
        <div
          style={{
            display: "flex",
            gap: "8px",
            fontSize: "0.875rem",
            color: "#475569",
          }}
        >
          <FaInfoCircle style={{ color: "#6E1E10", fontSize: "16px" }} />
          <div>{additional_info}</div>
        </div>
      )}

      {/* City/State/Zip */}
      <div style={{ display: "flex", gap: "8px", fontSize: "0.875rem" }}>
        <FaCity style={{ color: "#6E1E10", fontSize: "16px" }} />
        <div>
          {[city, state && pincode && `${state} - ${pincode}`, country]
            .filter(Boolean)
            .join(", ")}
        </div>
      </div>
    </div>
  );
}

const OrderCard = ({ orderData, statusColor = "#6E1E10" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleAccordion = () => setIsOpen(!isOpen);

  const handleDownloadInvoice = (e) => {
    e.stopPropagation();
    console.log("Downloading invoice for order:", orderData.id);
  };

  return (
    <>
      {/* Main Order Row */}
      <tr
        onClick={toggleAccordion}
        style={{ cursor: "pointer", verticalAlign: "middle" }}
      >
        <td style={{ width: "20%" }}>MS00000{orderData?.id}</td>
        <td style={{ width: "30%" }}>
          {orderData?.placed_at
            ? new Date(orderData.placed_at)
                .toLocaleDateString()
                .split("/")
                .join("-")
            : "N/A"}
        </td>
        <td style={{ width: "20%" }}>
          ₹
          {orderData?.total_amount?.toLocaleString(undefined, {
            minimumFractionDigits: 2,
          })}
        </td>
        <td style={{ width: "20%" }}>
          <Badge
            color="danger"
            className="text-white"
            style={{
              backgroundColor: statusColor,
              fontWeight: "600",
              fontSize: "0.75rem",
            }}
          >
            {orderData?.status}
          </Badge>
        </td>
        <td style={{ width: "10%" }}>
          <div className="d-flex align-items-center gap-2">
            {/* <Button
              color="danger"
              size="sm"
              onClick={handleDownloadInvoice}
              className="d-flex align-items-center gap-1 rounded-2 shadow-sm"
            >
              <MdDownload size={16} />
              Invoice
            </Button> */}
            <MdArrowRight
              size={20}
              style={{
                transform: isOpen ? "rotate(90deg)" : "rotate(0deg)",
                transition: "transform 0.3s ease",
              }}
            />
          </div>
        </td>
      </tr>

      {/* Expanded Row */}
      <tr>
        <td colSpan="5" className="p-0">
          <Collapse isOpen={isOpen}>
            <div className="p-3 border-top bg-light">
              {orderData?.order_items?.map((product) => (
                <Row key={product.id} className="align-items-center py-2">
                  <Col xs="12" md="6" className="d-flex gap-3">
                    <div style={{ maxWidth: "180px", maxHeight: "180px" }}>
                      <img
                        src={
                          typeof product?.product_images?.name === "string"
                            ? `${BASE_URL}/${product?.product_images?.name}`
                            : null
                        }
                        alt={product?.product_images?.alt_text}
                        className="img-fluid rounded h-auto w-100"
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                    <div>
                      <p className="fw-bold mb-1">{product?.product_name}</p>
                      <small>Qty: {product?.quantity}</small>
                    </div>
                  </Col>
                </Row>
              ))}

              {orderData?.customer_profile && (
                <div className="mt-3">
                  <AddressCard customerProfile={orderData.customer_profile} />
                </div>
              )}
            </div>
          </Collapse>
        </td>
      </tr>
    </>
  );
};

export default OrderCard;
