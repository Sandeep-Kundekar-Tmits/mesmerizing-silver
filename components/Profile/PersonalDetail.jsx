"use client"
import React, { useEffect, useState } from 'react';
import { FormGroup, Label, Input, Button, Row, Col, Card, CardBody, CardHeader, Spinner, FormFeedback } from 'reactstrap';
import { FiUser, FiMail, FiPhone, FiLock, FiEdit } from 'react-icons/fi';
import AccountDeactivateModal from '../AccountDeactivateModal';
import { useCustomGetApi } from '@/hooks/CustomerHooks/useCustomGetApi';
import { CUSTOMER_LOGOUT, DEACTIVATE_CUSTOMER_ACCOUNT } from '@/constant';
import { useCustomPostApi } from '@/hooks/CustomerHooks/useCustomPostApi';
import { useRouter } from 'next/navigation';

const PersonalDetail = ({ CustomerInfo, UpdateChanges, loading }) => {
    const navigate = useRouter()
    //  definging the deactivate customer account
    const { getData: DeactivateAccount, loading: DeactivateLoading } = useCustomGetApi(true)

    //  defining the  logout api
    const { postData: LogOut, loading: logoutLoading } = useCustomPostApi(true, "Account Removed successfully")
    const [isShowDeletePopup, setIsShowDeletepopup] = useState(false)
    const [isDeactivateCheck, setIsDeactivateCheck] = useState(false)
    const [Errors, setErrors] = useState({})
    const [isEditing, setIsEditing] = useState(false);
    const Gender = { Male: "Male", Female: "Female" }
    const [Info, setInfo] = useState({})
    //  storing userinfo
    useEffect(() => {
        if (CustomerInfo) {
            setInfo(CustomerInfo)
        }
    }, [CustomerInfo])

    //  updating the User info
    const inputOnChange = (e) => {
        const { name, value } = e.target
        setInfo({
            ...Info,
            [name]: value
        })
    }
    const SaveUserInfo = async () => {
        let errors = {}
        if (!Info?.first_name) errors.first_name = "First name is required";
        if (!Info?.last_name) errors.last_name = "Last name is required";
        if (!Info?.gender) errors.gender = "Gender is required";

        setErrors(errors)

        // sending callback function to parent
        if (Object.entries(errors).length < 1) {
            let updateSucces = await UpdateChanges(Info)
            if (updateSucces) setIsEditing(false)
        }

    }


    // confirm deleteAccount
    const ConfirmDeleteAccount = async () => {
        // deactive account api call
        let isAccountDeactivated = await DeactivateAccount(DEACTIVATE_CUSTOMER_ACCOUNT) // get api
        if (isAccountDeactivated) {
            // calling the logOut api
            let isLogggedOut = await LogOut(CUSTOMER_LOGOUT, {}) // post api

            if (isLogggedOut) {
                localStorage.removeItem("customer_token")
                sessionStorage.removeItem("prevPath");
                navigate.push("/")
            }
        }
    }
    return (
        <Card className="border border-top">
            <CardHeader className="bg-white border-0 py-3 d-flex  gap-2 flex-wrap-reverse justify-content-between align-items-center">
                <h5 className="mb-0 d-flex align-items-center">
                    <FiUser className="me-2" size={20} />
                    Personal Information
                </h5>
                <Button
                    color={isEditing ? "danger" : "danger"}
                    onClick={() => {
                        setIsEditing(!isEditing)
                        setInfo(CustomerInfo)
                    }}
                    className="d-flex align-items-center px-3 py-1 rounded-pill"
                >
                    <FiEdit className="me-1 mb-1" size={14} />
                    {isEditing ? 'Cancel' : 'Edit Profile'}
                </Button>
            </CardHeader>
            <CardBody className="pt-1">
                <Row className="g-2">
                    <Col md={6}>
                        <FormGroup>
                            <Label for="firstName" className="fw-medium text-muted">First Name</Label>
                            <Input
                                type="text"
                                name="first_name"
                                id="first_name"
                                value={Info?.first_name}
                                onChange={inputOnChange}
                                className="form-control-sm border-2 rounded-3"
                                disabled={!isEditing}
                                invalid={!!Errors?.first_name}
                            />
                            <FormFeedback>{Errors?.first_name}</FormFeedback>
                        </FormGroup>
                    </Col>
                    <Col md={6}>
                        <FormGroup>
                            <Label for="lastName" className="fw-medium text-muted">Last Name</Label>
                            <Input
                                type="text"
                                name="last_name"
                                id="last_name"
                                onChange={inputOnChange}
                                value={Info?.last_name}
                                className="form-control-sm border-2 rounded-3"
                                disabled={!isEditing}
                                invalid={!!Errors?.last_name}
                            />
                            <FormFeedback>{Errors?.last_name}</FormFeedback>
                        </FormGroup>
                    </Col>

                    <Col md={6}>
                        <FormGroup>
                            <Label for="gender" className="fw-medium text-muted">Gender</Label>
                            <Input
                                type="select"
                                name="gender"
                                id="gender"
                                onChange={inputOnChange}
                                className=" border-2 rounded-3"
                                value={Gender[Info?.gender]}
                                disabled={!isEditing}
                                invalid={Errors?.gender}
                            >
                                <option value="">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                                <option value="Prefer-not-to-say">Prefer not to say</option>
                            </Input>
                            <FormFeedback>{Errors?.gender}</FormFeedback>
                        </FormGroup>
                    </Col>

                    <Col md={6}>
                        <FormGroup>
                            <Label className="fw-medium text-muted">Email</Label>
                        
                                {/* <FiMail className="text-muted me-2" /> */}
                                <Input
                                    type="text"
                                    name="email_id"
                                    id="last_name"
                                    // onChange={inputOnChange}
                                    readOnly
                                    value={Info?.email_id}
                                    style={{height:"44px"}}
                                    className="form-control-sm border-2 rounded-3"
                                    disabled={!isEditing}
                                    invalid={!!Errors?.email_id}
                                />
                       
                        </FormGroup>
                    </Col>

                    <Col md={6}>
                        <FormGroup>
                            <Label className="fw-medium text-muted">Phone Number</Label>
                       
                                {/* <FiPhone className="text-muted me-2" /> */}
                                <Input
                                    type="text"
                                    name="phone_number"
                                     style={{height:"44px"}}
                                    id="last_name"
                                    // onChange={inputOnChange}
                                    readOnly
                                    value={Info?.phone_number}
                                    className="form-control-sm border-2 rounded-3"
                                    disabled={!isEditing}
                                    invalid={!!Errors?.phone_number}
                                />
                        </FormGroup>
                    </Col>

                    {isEditing && (
                        <Col md={6} className="d-flex justify-content-end align-content-center ">
                            <Button
                                color="danger"
                                className="px-4 py-2 mt-4 d-flex justify-content-center align-content-center rounded-pill fw-medium"
                                onClick={SaveUserInfo}
                                style={{ height: "40px" }}
                            >
                                {
                                    loading ? <Spinner>
                                        Loading...
                                    </Spinner> : "Save Changes"
                                }

                            </Button>
                        </Col>
                    )}
                </Row>

                <div className="mt-2 pt-2 border-top">
                    <h6 className="mb-3 d-flex align-items-center text-danger">
                        <FiLock className="me-2" />
                        Account Deactivation
                    </h6>
                    <div className="bg-light rounded-3 p-4">
                        <FormGroup check>
                            <Input checked={isDeactivateCheck} onChange={(e) => {
                                setIsDeactivateCheck(e.target.checked)
                            }} type="checkbox" id="deactivateAccount" className="me-2" />
                            <p>{ }</p>
                            <Label for="deactivateAccount" check className="text-muted">
                                I understand that deactivating my account will remove my personal information and this action cannot be undone.
                            </Label>
                        </FormGroup>
                        <Button onClick={() => {
                            setIsShowDeletepopup(true)
                        }} color="danger" disabled={!isDeactivateCheck} outline className="mt-3 px-4 py-2 rounded-pill">
                            Deactivate Account
                        </Button>
                    </div>
                </div>


            </CardBody>
            {
                isShowDeletePopup && <AccountDeactivateModal
                    toggle={() => setIsShowDeletepopup(false)}
                    loading={DeactivateLoading}
                    onDelete={ConfirmDeleteAccount} />
            }

        </Card>
    );
};

export default PersonalDetail;