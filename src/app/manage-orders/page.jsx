"use client"
import React, { useEffect, useMemo, useState } from "react";
import {
  Container,
  Row,
  Col,
  Nav,
  NavItem,
  NavLink,
  Input,
  Badge,
  Button,
  Spinner,
} from "reactstrap";
import OrderCard from "../../../components/manageOrderCart/OrderCart";
import { useCustomPostApi } from "@/hooks/CustomerHooks/useCustomPostApi";
import OrderDetailsSkeleton from "../../../components/skeletons/OrderDetailsSkeleton";
import { MANAGE_ORDER_API } from "@/constant";
import { FiFilter } from "react-icons/fi";
import { MdDownload } from "react-icons/md";
import { useRouter } from "next/navigation";

const OrderScreen = () => {
  const Navigate = useRouter()
  // defining the manage order  api
  const { postData: GetAllOrderdata, data: ManageOrderData, loading: orderDataLoading } = useCustomPostApi(true)
  // calling load more products api
  const { postData: GetAllOrderdataMore, data: ManageOrderDataMore, loading: orderDataMoreLoading } = useCustomPostApi(true)
  const [NextUrl, setNextUrl] = useState(null)
  const [activeStatus, setActiveStatus] = useState("All Orders");
  const [OrderInfo, setOrderInfo] = useState([]);
  const [Orders, setOrders] = useState([])
  const [statuses, setStatuses] = useState([
    {
      "label": "All Orders",
    },
    {
      "label": "placed",

    },
    {
      "label": "pending",
    },
    {
      "label": "shipped"
    },
    {
      "label": "delivered"
    }
  ]);
  // calling the order summer api
  useEffect(() => {
    GetAllOrderdata(MANAGE_ORDER_API)
  }, [])

  useEffect(() => {
    if (ManageOrderData) {
      setNextUrl(ManageOrderData?.next)
      setOrderInfo(ManageOrderData?.results)
      setOrders(ManageOrderData?.results)
    }
  }, [ManageOrderData])

  useEffect(() => {
    if (ManageOrderDataMore) {
      setNextUrl(ManageOrderDataMore?.next)
      setOrderInfo([...OrderInfo, ...ManageOrderDataMore?.results])
      setOrders([...Orders, ...ManageOrderDataMore?.results])
    }
  }, [ManageOrderDataMore])

  // useEffect(() => {
  //   const statusCounts = OrderInfo?.reduce((acc, order) => {
  //     acc[order.status] = (acc[order.status] || 0) + 1;
  //     return acc;
  //   }, {});

  //   const calculatedStatuses = [
  //     { label: "All Orders", count: OrderInfo?.length },
  //     ...Object.entries(statusCounts).map(([status, count]) => ({
  //       label: status,
  //       count
  //     }))
  //   ];
  //   console.log(calculatedStatuses, "calculatedStatuses")

  //   setStatuses(calculatedStatuses);
  // }, [OrderInfo]);

  const handleStatusChange = (label) => {
    setActiveStatus(label);
    setOrders(
      label === "All Orders"
        ? OrderInfo
        : OrderInfo?.filter(order => order.status === label)
    );
  };

  return (
    <Container fluid className="py-3 w-100">
      <Row className="align-items-center mb-1">
        <Col xs="12" md="6" className="mb-0 mb-md-0">
          <h1 className="fw-bold mb-0" style={{ letterSpacing: 1 ,fontSize:"30px"}}>
            YOUR ORDERS
          </h1>
          <span className="text-md-end text-wrap fw-semibold">View and manage your recent orders.</span>
        </Col>

        <Col xs="12" md="6" className="d-flex justify-content-end flex-wrap gap-2">
          <div className="d-flex align-items-center border px-2 rounded-2">
            <FiFilter className="me-2 mb-2 text-muted" style={{ width: "18px", height: '18px' }} />
            <Input
              type="select"
              className="border-0 p-2"
              style={{ minWidth: "180px" }}
              onChange={(e) => handleStatusChange(e.target.value)}  // Your status change handler
              value={activeStatus}      // Current selected status
            >
              {/* <option>Filter by Status</option> */}
              {statuses?.map(({ label, count }) => (
                <option key={label} value={label}>
                  {label}
                </option>
              ))}
            </Input>
          </div>
        </Col>
      </Row>

      {
        orderDataLoading ? <OrderDetailsSkeleton />
          :
          <>
            <Row className="mt-2 w-100">
              {Orders.length > 0 ? (
                <div className="table-responsive">
                  <table className="table w-100">
                    <thead>
                      <tr>
                        <th style={{ width: "20%" }}>Order No</th>
                        <th style={{ width: "30%" }}>Date</th>
                        <th style={{ width: "20%" }}>Order Amount</th>
                        <th style={{ width: "20%" }}>Status</th>
                        <th style={{ width: "10%" }}></th>
                      </tr>
                    </thead>
                    <tbody>
                      {Orders.map((order) => (
                        <React.Fragment key={order.id}>
                          {/* Main Table Row */}
                          {/* <tr onClick={() => toggleOrder(order.id)} style={{ cursor: 'pointer' }}>
                            <td>{order.orderNumber}</td>
                            <td>
                              {order?.placed_at ? new Date(order.placed_at).toLocaleDateString().split("/").join("-") : 'N/A'}
                            </td>
                            <td>
                              ₹{order?.total_amount?.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </td>
                            <td>
                              <Badge color="danger" className="text-white" style={{
                                backgroundColor: '#6E1E10',
                                fontWeight: '600',
                                fontSize: '0.75rem',
                              }}>
                                {order.status}
                              </Badge>
                            </td>
                            <td>
                              <Button
                                color="danger"
                                size="sm"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDownloadInvoice(order.id);
                                }}
                                className="d-flex align-items-center gap-1 rounded-2 shadow-sm"
                              >
                                <MdDownload size={16} />
                                Invoice
                              </Button>
                            </td>
                          </tr> */}

                          {/* Expanded OrderCard Row */}


                          <OrderCard orderData={order} className="mb-0" />
                        </React.Fragment>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="text-center py-5" style={{
                  background: 'linear-gradient(to bottom, #fff, #fff)',
                  borderRadius: '12px',
                  padding: '40px 20px',
                  margin: '20px 0',
                  border: '1px solid #f3e9e9'
                }}>
                  <div style={{
                    width: '100px',
                    height: '100px',
                    margin: '0 auto 25px',
                    background: 'radial-gradient(circle, #fff, #fdf2f2)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 4px 12px rgba(110, 30, 16, 0.1)'
                  }}>
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#D4A798" strokeWidth="2" />
                      <path d="M15 9L9 15M9 9L15 15" stroke="#6E1E10" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>

                  <h5 style={{
                    color: '#6E1E10',
                    fontSize: '1.5rem',
                    fontWeight: '500',
                    fontFamily: '"Playfair Display", serif',
                    marginBottom: '12px'
                  }}>
                    No Orders Found
                  </h5>

                  <p style={{
                    color: '#7D5A5A',
                    fontSize: '1rem',
                    maxWidth: '400px',
                    margin: '0 auto',
                    lineHeight: '1.6',
                    fontFamily: '"Montserrat", sans-serif'
                  }}>
                    We couldn't find any orders matching your current selection.
                  </p>

                  <button className="btn mt-4"
                    onClick={() => Navigate.push("/")}
                    style={{
                      backgroundColor: 'red',
                      color: 'white',
                      padding: '10px 28px',
                      borderRadius: '4px',
                      border: 'none',
                      fontSize: '0.9rem',
                      fontWeight: '500',
                      letterSpacing: '0.5px',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => e.target.style.backgroundColor = '#5A1710'}
                    onMouseLeave={(e) => e.target.style.backgroundColor = 'red'}>
                    Continue Shopping
                  </button>
                </div>
              )}
            </Row>
            {
              (Orders.length > 0 && NextUrl) && <div className="d-flex justify-content-center">
                <Button className="bg-danger border-0 rounded-1" onClick={() => GetAllOrderdataMore(NextUrl)}>{
                  orderDataMoreLoading ? <Spinner>loadding...</Spinner> : ""
                }Load More</Button>
              </div>
            }

          </>

      }

      <style>
        {`
          .bg-burgundy {
            background-color: #6E1E10 !important;
          }
          .border-burgundy {
            border-color: #6E1E10 !important;
          }
          .text-burgundy {
            color: #6E1E10 !important;
          }
          .nav-pills {
            border-bottom: none !important;
          }
          .nav-pills .nav-link {
            border-radius: 8px !important;
          }
          .nav-pills .nav-link.active {
            border-bottom: none !important;
          }
          
          @media (max-width: 767px) {
            .container-fluid {
              padding-left: 12px;
              padding-right: 12px;
            }
            .nav-pills {
              flex-wrap: nowrap !important;
              -webkit-overflow-scrolling: touch;
            }
          }
          
          @media (min-width: 768px) and (max-width: 991px) {
            .nav-pills .nav-link {
              min-width: 100px;
              padding: 0.375rem 0.5rem;
              font-size: 0.85rem;
            }
          }
        `}
      </style>
    </Container>
  );
};

export default OrderScreen;