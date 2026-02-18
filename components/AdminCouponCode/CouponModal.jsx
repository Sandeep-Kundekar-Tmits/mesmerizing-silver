import React, { useState, useEffect } from 'react';
import {
    Button,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Form,
    FormGroup,
    Label,
    Input,
    Col,
    Row,
    FormText,
    InputGroup,
    InputGroupText,
    Badge,
    FormFeedback,
    Spinner
} from 'reactstrap';
import { FiPercent, FiDollarSign, FiTruck, FiUser, FiClock, FiMaximize2 } from 'react-icons/fi';
import { useGetApiCall } from '@/hooks/useGetApi';
import { ADMIN_GET_ALL_CATEGORIES, ADMIN_GET_PRODUCTS, ADMIN_GET_SPECIFIC_COUPON_CODE } from '@/constant';
import Select from 'react-select'

const CouponModal = ({ isOpen, toggle, initialValues = null, isToUpdate = false, UpdateForm, submitNewForm, loading = false, IdToUpdate = null }) => {
    // all categories options
    const [CategoryOptions, setCategoryOptions] = useState([])
    // all products options
    const [AllProductsOptions, setAllProductsOptions] = useState([])
    // form data
    const [formData, setFormData] = useState({
        code: '',
        discount_type: 'percentage',
        discount_value: 0,
        min_purchase: 0,
        max_discount: 0,
        max_discount_note: '',
        valid_from: '',
        valid_to: '',
        usage_limit: 0,
        usage_count: 0,
        only_new_user: false,
        free_shipping: false,
        is_active: false,
        applicable_categories: [],
        applicable_countries: [],
        applicable_products: []
    });
    // defining   the category api
    const { apifunc: GetAllCategories, data: AllCategorires } = useGetApiCall(true)
    // defining the get all products api
    const { apifunc: GetAllProducts, data: AllProducts } = useGetApiCall(true)

    //  defining the get Specific Coupons codes api
    const { apifunc: GetSpecificCoupon, data: CouponCode, loading: CouponsCodesLoading } = useGetApiCall(true)
    useEffect(() => {
        // calling the get all Categories api
        GetAllCategories(ADMIN_GET_ALL_CATEGORIES)
        // calling the get all Product api
        GetAllProducts(ADMIN_GET_PRODUCTS)
    }, [])

    //  Errors
    const [Errors, setErrors] = useState({})


    useEffect(() => {
        if (AllCategorires) {
            // updating the categories
            let OptionCategories = AllCategorires.map((ele) => {
                return {
                    value: ele?.name,
                    label: ele?.name,
                    id: ele?.id,
                }
            })
            setCategoryOptions(OptionCategories)
        }

        if (AllProducts) {
            // updating the products
            let OptionProducts = AllProducts.map((ele) => {
                return {
                    value: ele?.name,
                    label: ele?.name,
                    id: ele?.id
                }
            })

            setAllProductsOptions(OptionProducts)
        }
    }, [AllCategorires, AllProducts])


    // on input change
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    // submit form
    const handleSubmit = (e) => {
        e.preventDefault();
        const errors = {}
        Object.entries(formData).forEach(([key, value]) => {
            // Skip validation for these optional fields
            const optionalFields = [
                "applicable_categories",
                "applicable_countries",
                "applicable_products",
                "free_shipping",
                "usage_count",
                "is_active",
                "only_new_user",
                "id"
            ];

            if (optionalFields.includes(key)) {
                return; // Skip validation for optional fields
            }

            if (!value) {
                errors[key] = `${key} is required`;
            }
        });


        setErrors(errors)
        if (Object.entries(errors).length < 1) {
            if (isToUpdate) {
                UpdateForm(formData)
            }
            else {
                submitNewForm(formData)
            }
        }
    };



    //  handling for the update 
    useEffect(() => {
        if (isToUpdate && initialValues) {
            GetSpecificCoupon(`${ADMIN_GET_SPECIFIC_COUPON_CODE}${IdToUpdate}`).then((data) => {
                setFormData(data)
            }).catch(() => {
                setFormData([])
            })

        }
    }, [isToUpdate && initialValues])


    return (
        <Modal isOpen={isOpen} toggle={toggle} size="lg" className="coupon-modal">
            <ModalHeader toggle={toggle} className="">
                <h4 className="mb-0 font-weight-bold">
                    {initialValues ? 'Edit Coupon' : 'Create New Coupon'}
                </h4>
            </ModalHeader>
            <Form onSubmit={handleSubmit}>

                <ModalBody className="px-4 py-3" style={{ minHeight: "400px" }}>
                    {
                        CouponsCodesLoading ? <div className='d-flex h-100 w-100 justify-content-center align-items-center'>
                            <Spinner style={{ width: '3rem', height: '3rem' }}>
                                Loading...
                            </Spinner>
                        </div> :
                            <div>
                                <Row className="mb-4">
                                    <Col md={6}>
                                        <FormGroup>
                                            <Label for="code" className="font-weight-bold">Coupon Code</Label>
                                            <Input
                                                type="text"
                                                name="code"
                                                id="code"
                                                value={formData.code}
                                                onChange={handleChange}
                                                placeholder="e.g., SUMMER20"
                                                invalid={!!Errors?.code}
                                            />
                                            <FormFeedback>{Errors?.code}</FormFeedback>
                                        </FormGroup>
                                    </Col>
                                    <Col md={6}>
                                        <FormGroup>
                                            <Label for="discount_type" className="font-weight-bold">Discount Type</Label>
                                            <Input
                                                type="select"
                                                name="discount_type"
                                                id="discount_type"
                                                value={formData.discount_type}
                                                onChange={handleChange}
                                                invalid={!!Errors?.discount_type}
                                            >
                                                <option value="percentage">Percentage Discount</option>
                                                <option value="fixed">Fixed Amount Discount</option>
                                            </Input>
                                            <FormFeedback>{Errors?.discount_type}</FormFeedback>
                                        </FormGroup>
                                    </Col>
                                </Row>

                                <div className="bg-light p-3 rounded mb-4">
                                    <Row>
                                        <Col md={6}>
                                            <FormGroup>
                                                <Label for="discount_value" className="font-weight-bold">
                                                    {formData.discount_type === 'percentage' ? (
                                                        <>
                                                            <FiPercent className="mr-1" /> Discount Percentage
                                                        </>
                                                    ) : (
                                                        <>
                                                            ₹ Discount Amount
                                                        </>
                                                    )}
                                                </Label>
                                                <InputGroup>
                                                    <Input
                                                        type="number"
                                                        name="discount_value"
                                                        id="discount_value"
                                                        value={formData.discount_value}
                                                        onChange={handleChange}
                                                        min="0"
                                                        step={formData.discount_type === 'percentage' ? "0.1" : "1"}
                                                        invalid={!!Errors?.discount_value}
                                                    />
                                                    <InputGroupText>
                                                        {formData.discount_type === 'percentage' ? '%' : '₹'}
                                                    </InputGroupText>
                                                </InputGroup>
                                                <FormFeedback>{Errors?.discount_value}</FormFeedback>
                                                {formData.discount_type === 'percentage' && (
                                                    <FormText color="muted">Enter percentage value (e.g., 10 for 10%)</FormText>
                                                )}
                                            </FormGroup>
                                        </Col>
                                        <Col md={6}>
                                            <FormGroup>
                                                <Label for="min_purchase" className="font-weight-bold">
                                                    ₹ Minimum Purchase
                                                </Label>
                                                <InputGroup>
                                                    <Input
                                                        type="number"
                                                        name="min_purchase"
                                                        id="min_purchase"
                                                        value={formData.min_purchase}
                                                        onChange={handleChange}
                                                        min="0"
                                                        step="1"
                                                        invalid={!!Errors?.min_purchase}
                                                    />
                                                    <InputGroupText>₹</InputGroupText>
                                                </InputGroup>
                                                <FormFeedback>{Errors?.min_purchase}</FormFeedback>
                                                <FormText color="muted">Minimum order value to apply coupon</FormText>
                                            </FormGroup>
                                        </Col>
                                    </Row>

                                    <Row>
                                        <Col md={6}>
                                            <FormGroup>
                                                <Label for="max_discount" className="font-weight-bold">
                                                    <FiMaximize2 className="mr-1" /> Maximum Discount
                                                </Label>
                                                <InputGroup>
                                                    <Input
                                                        type="number"
                                                        name="max_discount"
                                                        id="max_discount"
                                                        value={formData.max_discount}
                                                        onChange={handleChange}
                                                        min="0"
                                                        step="1"
                                                        invalid={!!Errors?.max_discount}
                                                    />
                                                    <InputGroupText>₹</InputGroupText>
                                                </InputGroup>
                                                <FormFeedback>{Errors?.max_discount}</FormFeedback>
                                                <FormText color="muted">Maximum discount applicable</FormText>
                                            </FormGroup>
                                        </Col>
                                        <Col md={6}>
                                            <FormGroup>
                                                <Label for="max_discount_note" className="font-weight-bold">
                                                    Max Discount Note
                                                </Label>
                                                <Input
                                                    type="text"
                                                    name="max_discount_note"
                                                    id="max_discount_note"
                                                    value={formData.max_discount_note}
                                                    onChange={handleChange}
                                                    placeholder="e.g., Max ₹200 off"
                                                    invalid={!!Errors?.max_discount_note}
                                                />
                                                <FormFeedback>{Errors?.max_discount_note}</FormFeedback>
                                                <FormText color="muted">This will be shown to customers</FormText>
                                            </FormGroup>
                                        </Col>
                                    </Row>
                                </div>

                                <div className="bg-light p-3 rounded mb-4">
                                    <h6 className="font-weight-bold mb-3"><FiClock className="mr-2" /> Validity Period</h6>
                                    <Row>
                                        <Col md={6}>
                                            <FormGroup>
                                                <Label for="valid_from" className="font-weight-bold">Valid From</Label>
                                                <Input
                                                    type="date"
                                                    name="valid_from"
                                                    id="valid_from"
                                                    value={formData.valid_from ? new Date(formData.valid_from).toISOString().split('T')[0] : ''}
                                                    onChange={handleChange}
                                                    invalid={!!Errors?.valid_from}
                                                />
                                                <FormFeedback>{Errors?.valid_from}</FormFeedback>
                                            </FormGroup>
                                        </Col>
                                        <Col md={6}>
                                            <FormGroup>
                                                <Label for="valid_to" className="font-weight-bold">Valid To</Label>
                                                <Input
                                                    type="date"
                                                    name="valid_to"
                                                    id="valid_to"
                                                    value={formData.valid_to ? new Date(formData.valid_to).toISOString().split('T')[0] : ''}
                                                    onChange={handleChange}
                                                    invalid={!!Errors?.valid_to}
                                                />
                                                <FormFeedback>{Errors?.valid_to}</FormFeedback>
                                            </FormGroup>
                                        </Col>
                                    </Row>
                                </div>
                                {/* category and products */}
                                <div className="bg-light p-3 rounded mb-4">
                                    <h6 className="font-weight-bold mb-3">Category and Products</h6>
                                    <Row>
                                        <Col md={6}>
                                            <FormGroup>
                                                <Label for="usage_limit" className="font-weight-bold">Select Categories</Label>
                                                <Select
                                                    isMulti
                                                    options={CategoryOptions}
                                                    value={CategoryOptions.map((ele) => {
                                                        if (formData.applicable_categories.includes(ele?.id)) {
                                                            return ele
                                                        }
                                                    })}
                                                    onChange={(value) => {
                                                        setFormData({
                                                            ...formData,
                                                            applicable_categories: value.map((ele) => ele.id)
                                                        })
                                                    }} />
                                            </FormGroup>
                                        </Col>
                                        <Col md={6}>
                                            <FormGroup>
                                                <Label for="usage_count" className="font-weight-bold">Select Products</Label>
                                                <Select
                                                    isMulti
                                                    options={AllProductsOptions}
                                                    value={AllProductsOptions.map((ele) => {
                                                        if (formData.applicable_products.includes(ele?.id)) {
                                                            return ele
                                                        }
                                                    })}
                                                    onChange={(value) => {
                                                        setFormData({
                                                            ...formData,
                                                            applicable_products: value.map((ele) => ele.id)
                                                        })
                                                    }} />
                                            </FormGroup>
                                        </Col>
                                    </Row>
                                </div>

                                <div className="bg-light p-3 rounded mb-4">
                                    <h6 className="font-weight-bold mb-3">Usage Limits</h6>
                                    <Row>
                                        <Col md={6}>
                                            <FormGroup>
                                                <Label for="usage_limit" className="font-weight-bold">Total Usage Limit</Label>
                                                <Input
                                                    type="number"
                                                    name="usage_limit"
                                                    id="usage_limit"
                                                    value={formData.usage_limit}
                                                    onChange={handleChange}
                                                    min="0"
                                                    step="1"
                                                    invalid={!!Errors?.usage_limit}
                                                />
                                                <FormFeedback>{Errors?.usage_limit}</FormFeedback>

                                                <FormText color="muted">Set to 0 for unlimited usage</FormText>
                                            </FormGroup>
                                        </Col>
                                        <Col md={6}>
                                            <FormGroup>
                                                <Label for="usage_count" className="font-weight-bold">Current Usage</Label>
                                                <Input
                                                    type="number"
                                                    name="usage_count"
                                                    id="usage_count"
                                                    value={formData.usage_count}
                                                    onChange={handleChange}
                                                    min="0"
                                                    step="1"
                                                    disabled
                                                    className="bg-white"
                                                />
                                            </FormGroup>
                                        </Col>
                                    </Row>
                                </div>

                                <div className="bg-light p-3 rounded mb-4">
                                    <h6 className="font-weight-bold mb-3">Additional Options</h6>
                                    <Row>
                                        <Col md={4}>
                                            <FormGroup check className="mb-2">
                                                <Label check className="">
                                                    <div>
                                                        <Input
                                                            type="checkbox"
                                                            name="only_new_user"
                                                            checked={formData.only_new_user}
                                                            onChange={handleChange}
                                                            className="mr-2"
                                                        />
                                                        <div className="font-weight-bold"><FiUser className="mr-1" /> New Users Only</div>
                                                    </div>
                                                    <small className="text-muted">Only for first-time customers</small>
                                                </Label>
                                            </FormGroup>
                                        </Col>
                                        <Col md={4}>
                                            <FormGroup check className="mb-2">
                                                <Label check className="">
                                                    <div>
                                                        <Input
                                                            type="checkbox"
                                                            name="free_shipping"
                                                            checked={formData.free_shipping}
                                                            onChange={handleChange}
                                                            className="mr-2"
                                                        />
                                                        <div className="font-weight-bold"><FiTruck className="mr-1" /> Free Shipping</div>
                                                    </div>

                                                    <small className="text-muted">Waive shipping fees</small>

                                                </Label>
                                            </FormGroup>
                                        </Col>
                                        <Col md={4}>
                                            <FormGroup check className="mb-2">
                                                <Label check className="">
                                                    <div>
                                                        <Input
                                                            type="checkbox"
                                                            name="is_active"
                                                            checked={formData.is_active}
                                                            onChange={handleChange}
                                                            className="mr-2"
                                                        />
                                                        <div className="font-weight-bold">Active Coupon</div>
                                                    </div>
                                                    <small className="text-muted">Make coupon available</small>

                                                </Label>
                                            </FormGroup>
                                        </Col>
                                    </Row>
                                </div>
                            </div>
                    }

                </ModalBody>


                <ModalFooter className="bg-light">
                    <Button color="secondary" onClick={toggle} className="px-4 rounded-2 shadow">
                        Cancel
                    </Button>
                    <Button color="primary" type="submit" className="px-4 d-flex justify-content-center align-items-center rounded-2 shadow">
                        {loading ? <div className='d-flex justify-content-center align-items-center'>
                            <Spinner>
                                Loading...
                            </Spinner>
                            <span>{initialValues ? 'Updating....' : 'Creating...'}</span>
                        </div> : initialValues ? 'Update Coupon' : 'Create Coupon'}
                    </Button>
                </ModalFooter>
            </Form>
        </Modal>
    );
};

export default CouponModal;