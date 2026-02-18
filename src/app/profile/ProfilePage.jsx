"use client"
import { Row, Col, Card, CardBody, ListGroup, ListGroupItem, Badge, Spinner, Button } from 'reactstrap';
import { FiUser, FiMapPin, FiLogOut } from 'react-icons/fi';
import { useEffect, useState } from 'react';
import Breadcrumbs from '../../../components/Breadcrubs';
import PersonalDetail from '../../../components/Profile/PersonalDetail';
import AddressList from '../../../components/Profile/AddressList';
import { CUSTOMER_LOGOUT, CUSTOMER_SEND_OTP, GET_CUSTOMER_PROFILE, UPDATE_CUSTOMER_PROFILE } from '@/constant';
import { useCustomPostApi } from '@/hooks/CustomerHooks/useCustomPostApi';
import { useRouter } from 'next/navigation';
import { useCustomGetApi } from '@/hooks/CustomerHooks/useCustomGetApi';
import { usePostApiCall } from '@/hooks/usePostApi';

export default function ProfilePage() {
    const [activeTab, setActiveTab] = useState('personal-information');
    const navigate = useRouter()
    const { postData: UserSignOut, loading: LogoutLoading } = useCustomPostApi(false, "Logged Out Successfully", () => { })
    const navItems = [
        { id: 'personal-information', label: 'Personal Information', icon: <FiUser /> },
        { id: 'addresses', label: 'My Addresses', icon: <FiMapPin /> },
        { id: 'logout', label: 'Log Out', icon: <FiLogOut /> }
    ];


    // customer info
    const [customerInfo, setCustomerInfo] = useState({
        first_name: "",
        last_name: "",
        gender: null
    })


    // customer  send otp api 
    const { postData: SendOTP, error: SendOtpError, loading: OTPloading } = usePostApiCall(false, "OTP has sent on your email id", () => { })
    //  defining the get customer info api
    const { getData: GetCustomerInfo, data: CustomerData, loading: CustomerInfoLoading } = useCustomGetApi(true)

    //  defining the update customer  profile api
    const { postData: UpdateCustomer, loading: UpdateCustomerLoading, data: UpdatedCustomerInfo } = useCustomPostApi(true, "User updated Successfully")
    useEffect(() => {
        GetCustomerInfo(GET_CUSTOMER_PROFILE)
    }, [])


    useEffect(() => {
        if (CustomerData) {
            setCustomerInfo(CustomerData?.data)
        }
    }, [CustomerData])


    // calling the update user info api
    const UpdateChanges = async (updatedInfo) => {
        let UpdatedData = await UpdateCustomer(UPDATE_CUSTOMER_PROFILE, updatedInfo)

        if (UpdatedData) {
            setCustomerInfo(UpdatedData?.data)
            return true
        }

    }

    const Components = [
        {
            title: "personal-information",
            comp: <PersonalDetail
                CustomerInfo={customerInfo}
                UpdateChanges={UpdateChanges}
                loading={UpdateCustomerLoading}
            />
        },
        {
            title: "addresses",
            comp: <AddressList />
        }
    ]

    const ReturnComponent = (title) => {
        let component = Components.find(ele => ele.title === title)
        if (!component) {
            return <></>
        }
        return component.comp
    }

    const NavigateToVerifyUser = async () => {
        let isOtpSend = await SendOTP(CUSTOMER_SEND_OTP, {
            email_id: customerInfo?.email_id
        })
        if (isOtpSend?.otp) {
            navigate.push("/verify-user")
        }
    }
    const isVerified = customerInfo?.is_verified; // boolean


    return (
        <div className="bg-light" >
            <Breadcrumbs parent={"Home"} title={"Profile"} />

            <Row className="mt-0  bg-white" style={{ minHeight: "70vh" }}>
                <Col md="4" lg="3" className="mb-4 border-0 border-end">
                    <Card className=" border-0  ">
                        <CardBody className="text-center p-4">

                            <div className="d-flex align-items-center flex-column justify-content-center">
                                <h4 className="mb-1 me-2">
                                    {customerInfo?.first_name} {customerInfo?.last_name}
                                </h4>
                                <Badge
                                    className={`rounded-pill px-3 py-1 mb-2 fw-semibold  shadow-sm `}
                                    onClick={!isVerified && NavigateToVerifyUser}
                                    color={isVerified ? "primary" : "danger"}
                                    style={{
                                        cursor: !isVerified ? "pointer" : "default",
                                        letterSpacing: "0.5px",
                                        fontSize: "0.75rem",
                                        ...(!isVerified && {
                                            background: OTPloading
                                                ? "#ffc107" // Yellow while sending OTP
                                                : "linear-gradient(90deg, #dc3545, #ff5f6d)", // gradient for not verified
                                            border: "none"
                                        }),
                                    }}
                                >
                                    {isVerified
                                        ? "Verified"
                                        : OTPloading
                                            ? "OTP Sending..."
                                            : "Click To Verify"}
                                </Badge>

                            </div>

                            <p className="text-black fw-semibold mb-3 p-1 border rounded-5 bg-body-secondary">
                                {customerInfo?.email_id}
                            </p>


                            <ListGroup flush className="profile-nav">
                                {navItems.map(item => (
                                    <ListGroupItem
                                        key={item.id}
                                        tag="button"
                                        action
                                        active={activeTab === item.id}
                                        onClick={async () => {
                                            if (item.id === "logout") {
                                                let isLogggedOut = await UserSignOut(CUSTOMER_LOGOUT, "", true)
                                                if (isLogggedOut) {
                                                    localStorage.removeItem("customer_token")
                                                    // sessionStorage.removeItem("prevPath");
                                                    navigate.push("/signin")
                                                }
                                            }
                                            else {
                                                setActiveTab(item.id)
                                            }

                                        }}
                                        className={`d-flex justify-content-between align-items-center border-0 py-2 px-3 rounded-4 ${activeTab === item.id && "bg-danger"}`}
                                    >
                                        <span>
                                            <span className="me-2">{item.icon}</span>
                                            {item.label}
                                            {
                                                item.id === "logout" && <span className='ms-3'>
                                                    {
                                                        LogoutLoading && <Spinner>
                                                            Loading...
                                                        </Spinner>

                                                    }
                                                </span>
                                            }

                                        </span>
                                        {item.badge && <Badge color="danger" pill>{item.badge}</Badge>}
                                    </ListGroupItem>
                                ))}
                            </ListGroup>
                        </CardBody>
                    </Card>
                </Col>

                <Col md="8" lg="9">
                    <Card className="border-0">
                        <CardBody className="p-4">
                            {ReturnComponent(activeTab)}
                        </CardBody>
                    </Card>
                </Col>
            </Row>

            <style jsx>{`
        .profile-nav .list-group-item {
          transition: all 0.3s ease;
          border-radius: 5px;
        }
        .profile-nav .list-group-item:hover {
          background-color: rgba(220, 53, 69, 0.1);
        }
        .profile-nav .list-group-item.active {
          background-color: red;
          color: white;
          border-color: #dc3545;
        }
        .profile-nav .list-group-item.active svg {
          color: white;
        }
      `}</style>
        </div>
    )
}
