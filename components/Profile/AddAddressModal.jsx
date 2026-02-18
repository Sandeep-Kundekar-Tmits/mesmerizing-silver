import { useEffect, useState } from "react";
const { Modal, ModalHeader, ModalBody, ModalFooter, Row, Col, Input, Label, Button, Form, FormGroup, Spinner, FormFeedback } = require("reactstrap");

const AddAddressModal = ({ toggle, submitNewAddress, loading, isUpdate = false, DataToUpdate = null, UpdatePresentAddress }) => {
    const [address, setAddress] = useState({
        full_name: "",
        phone_number: "",
        phone_code: "+91",
        alt_phone_number: "",
        alt_phone_code: "+91",
        address: "",
        additional_info: "",
        landmark: "",
        city: "",
        state: "",
        pincode: "",
        address_type: "Home",
        is_default: false,
        country_name: "India",
        country: 1,
    });
    const [Errors, setErrors] = useState({})


    useEffect(() => {
        if (isUpdate && DataToUpdate) {
            setAddress({
                full_name: DataToUpdate?.full_name || "",
                phone_number: DataToUpdate?.phone_number || "",
                phone_code: DataToUpdate?.phone_code || "+91",
                alt_phone_number: DataToUpdate?.alt_phone_number || "",
                alt_phone_code: DataToUpdate?.alt_phone_code || "+91",
                address: DataToUpdate?.address || "",
                additional_info: DataToUpdate?.additional_info || "",
                landmark: DataToUpdate?.landmark || "",
                city: DataToUpdate?.city || "",
                state: DataToUpdate?.state || "",
                pincode: DataToUpdate?.pincode || "",
                address_type: DataToUpdate?.address_type || "Home",
                is_default: DataToUpdate?.is_default || false,
                country_name: DataToUpdate?.country_name || "India",
                country: 1,
            })
        }
    }, [DataToUpdate])

    const onInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setAddress((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    //  add new address
    const submitAddress = () => {
        let errors = {}
        Object.entries(address).forEach(([key, value]) => {
            if (key === "is_default" || key === "alt_phone_number" || key === "additional_info" || key === "landmark") {
                return
            }
            if (!value || value === "") {
                errors[key] = `${key} is required`
            }
        })

        setErrors(errors)

        // 
        if (Object.values(errors).every(ele => ele === "")) {
            // calling the callback function
            submitNewAddress(address)
        }
    };

    // update address 
    const UpdateAddress = () => {
        let errors = {}
        Object.entries(address).forEach(([key, value]) => {
            if (key === "is_default" || key === "alt_phone_number" || key === "additional_info" || key === "landmark") {
                return
            }
            if (!value || value === "") {
                errors[key] = `${key} is required`
            }
        })

        setErrors(errors)

        if (Object.values(errors).every(ele => ele === "")) {
            // calling the callback function
            UpdatePresentAddress(address)
        }
    }

    return (
        <Modal isOpen={true} size='lg' centered backdrop="static" className="border-0">
            <ModalHeader toggle={toggle} className="border-bottom ">
                <div className="d-flex align-items-center">
                    <div className="bg-danger p-2 rounded-circle me-3">
                        <i className="bi bi-geo-alt-fill text-white" style={{ fontSize: "1.25rem" }}></i>
                    </div>
                    <div>
                        <h5 className="fw-bold m-0">{isUpdate ? "Update Shiping Address" : "Add New Shipping Address"}</h5>
                    </div>
                </div>
            </ModalHeader>
            <div>
                <ModalBody className='px-4 py-1'>
                    <p className="small text-muted m-0 my-2">Fill in the details for delivery</p>
                    <Row className='g-3'>
                        <Col md="6"  >
                            <FormGroup className="mb-0 mt-0">
                                <Label for="full_name" className="small fw-semibold mb-0">Full Name*</Label>
                                <Input
                                    type="text"
                                    className="form-control-sm rounded-2 shadow-sm"
                                    id="full_name"
                                    name="full_name"
                                    value={address.full_name}
                                    onChange={onInputChange}
                                    placeholder="Enter your full name"
                                    invalid={!!Errors?.full_name}
                                />
                                <FormFeedback>{Errors?.full_name}</FormFeedback>
                            </FormGroup>
                        </Col>
                        <Col md="6">
                            <FormGroup className="mb-0 mt-0">
                                <Label for="address_type" className="small fw-semibold mb-0">Address Type*</Label>
                                <div className="d-flex gap-2">
                                    {['Home', 'Work'].map((type) => (
                                        <div key={type} className="form-check">
                                            <input
                                                className="form-check-input"
                                                type="radio"
                                                name="address_type"
                                                id={`address_type_${type}`}
                                                value={type}
                                                checked={address.address_type === type}
                                                onChange={onInputChange}
                                            />
                                            <label className="form-check-label small" htmlFor={`address_type_${type}`}>
                                                {type}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                            </FormGroup>
                        </Col>
                        <Col md="6" className="mb-0 mt-0">
                            <FormGroup>
                                <Label for="phone_number" className="small fw-semibold mb-0">Phone Number*</Label>
                                <div className="d-flex align-items-center">
                                    <select
                                        className="form-select-sm rounded-start border shadow-sm"
                                        style={{ width: "90px", borderRight: 'none' }}
                                        name="phone_code"
                                        value={address.phone_code}
                                        onChange={onInputChange}
                                    >
                                        <option value="+91">+91</option>
                                        <option value="+1">+1</option>
                                        <option value="+44">+44</option>
                                    </select>
                                    <Input
                                        type="tel"
                                        className="form-control-sm rounded-end-2 shadow-sm"
                                        id="phone_number"
                                        name="phone_number"
                                        value={address.phone_number}
                                        onChange={onInputChange}
                                        placeholder="Phone number"
                                        invalid={!!Errors?.phone_number}
                                    />

                                </div>
                                <small className="text-danger fw-bold">{Errors?.phone_number}</small>
                            </FormGroup>
                        </Col>
                        <Col md="6" className="mb-0 mt-0">
                            <FormGroup>
                                <Label for="alt_phone_number" className="small fw-semibold mb-0">Alternate Phone</Label>
                                <div className="d-flex align-items-center">
                                    <select
                                        className="form-select-sm rounded-start border shadow-sm"
                                        style={{ width: "90px", borderRight: 'none' }}
                                        name="alt_phone_code"
                                        value={address.alt_phone_code}
                                        onChange={onInputChange}
                                    >
                                        <option value="+91">+91</option>
                                        <option value="+1">+1</option>
                                        <option value="+44">+44</option>
                                    </select>
                                    <Input
                                        type="tel"
                                        className="form-control-sm rounded-end-2 shadow-sm"
                                        id="alt_phone_number"
                                        name="alt_phone_number"
                                        value={address.alt_phone_number}
                                        onChange={onInputChange}
                                        placeholder="Alternate phone "
                                        invalid={!!Errors?.alt_phone_number}
                                    />
                                </div>
                                <small className="text-danger fw-bold">{Errors?.alt_phone_number}</small>
                            </FormGroup>
                        </Col>
                        <Col md="12" className="mb-0 mt-0">
                            <FormGroup>
                                <Label for="address" className="small fw-semibold mb-0">Street Address*</Label>
                                <Input
                                    type="textarea"
                                    rows={2}
                                    className="form-control-sm rounded-2 shadow-sm"
                                    id="address"
                                    name="address"
                                    value={address.address}
                                    onChange={onInputChange}
                                    placeholder="House no., Building, Street, Area"
                                    invalid={!!Errors?.address}
                                />
                                <FormFeedback>{Errors?.address}</FormFeedback>
                            </FormGroup>
                        </Col>
                        <Col md="6" className="mb-0 mt-0">
                            <FormGroup>
                                <Label for="landmark" className="small fw-semibold mb-0">Landmark</Label>
                                <Input
                                    type="text"
                                    className="form-control-sm rounded-2 shadow-sm"
                                    id="landmark"
                                    name="landmark"
                                    value={address.landmark}
                                    onChange={onInputChange}
                                    placeholder="Nearby location"
                                    invalid={!!Errors?.landmark}
                                />
                                <FormFeedback>{Errors?.landmark}</FormFeedback>
                            </FormGroup>
                        </Col>
                        <Col md="6" className="mb-0 mt-0">
                            <FormGroup>
                                <Label for="pincode" className="small fw-semibold mb-0">Pincode*</Label>
                                <Input
                                    type="number"
                                    className="form-control-sm rounded-2 shadow-sm"
                                    id="pincode"
                                    name="pincode"
                                    value={address.pincode}
                                    onChange={onInputChange}
                                    placeholder="6-digit postal code"
                                    invalid={!!Errors?.pincode}
                                />
                                <FormFeedback>{Errors?.pincode}</FormFeedback>
                            </FormGroup>
                        </Col>
                        <Col md="6" className="mb-0 mt-0">
                            <FormGroup>
                                <Label for="city" className="small fw-semibold mb-0">City*</Label>
                                <Input
                                    type="text"
                                    className="form-control-sm rounded-2 shadow-sm"
                                    id="city"
                                    name="city"
                                    value={address.city}
                                    onChange={onInputChange}
                                    placeholder="Enter your city"
                                    invalid={!!Errors?.city}
                                />
                                <FormFeedback>{Errors?.city}</FormFeedback>
                            </FormGroup>
                        </Col>
                        <Col md="6" className="mb-0 mt-0">
                            <FormGroup>
                                <Label for="state" className="small fw-semibold mb-0">State*</Label>
                                <Input
                                    type="text"
                                    className="form-control-sm rounded-2 shadow-sm"
                                    id="state"
                                    name="state"
                                    value={address.state}
                                    onChange={onInputChange}
                                    placeholder="Enter your state"
                                    invalid={!!Errors?.state}
                                />
                                <FormFeedback>{Errors?.state}</FormFeedback>
                            </FormGroup>
                        </Col>
                        <Col md="12" className="mb-0 mt-0">
                            <FormGroup>
                                <Label for="additional_info" className="small fw-semibold mb-0">
                                    Delivery Instructions
                                </Label>
                                <Input
                                    type="textarea"
                                    rows={2}
                                    className="form-control-sm rounded-2 shadow-sm"
                                    id="additional_info"
                                    name="additional_info"
                                    value={address.additional_info}
                                    onChange={onInputChange}
                                    placeholder="e.g. Leave at front door if I'm not home"
                                    invalid={!!Errors?.additional_info}
                                />
                                <FormFeedback>{Errors?.additional_info}</FormFeedback>
                            </FormGroup>
                        </Col>
                        <Col md="12" className="mb-0 mt-0">
                            <div className="form-check ">
                                <div className="d-flex align-items-center">
                                    <input
                                        type="checkbox"
                                        className="form-check-input me-2"
                                        id="is_default"
                                        name="is_default"
                                        checked={address.is_default}
                                        onChange={onInputChange}
                                    />
                                    <Label check for="is_default" className="form-check-label small">
                                        Set as default shipping address
                                    </Label>
                                </div>
                                <p className="small text-muted mt-1 ms-4">Use this address for all future orders</p>
                            </div>
                        </Col>
                    </Row>
                </ModalBody>
                <ModalFooter className="border-top  px-4 py-1 ">
                    <Button
                        color="light"
                        className="rounded-2 px-4 py-2 border btn-sm fw-medium"
                        onClick={toggle}
                    >
                        Cancel
                    </Button>
                    <Button
                        color="danger"
                        className="rounded-2 d-flex justify-content-center align-content-center px-4 py-2 shadow-sm btn-sm fw-medium"
                        type="button"
                        onClick={isUpdate ? UpdateAddress : submitAddress}
                    >
                        {
                            loading ? <Spinner>
                                Loading...
                            </Spinner> : "Save Address"
                        }
                    </Button>
                </ModalFooter>
            </div>
        </Modal>
    );
};

export default AddAddressModal;