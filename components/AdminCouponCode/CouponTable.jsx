import React, { useState, useEffect } from 'react';
import {
    Table,
    Badge,
    ButtonGroup,
    Button,
    Input,
    InputGroup,
    InputGroupText,
    Pagination,
    PaginationItem,
    PaginationLink,
    Row,
    Col,
    FormGroup,
    Label,
    Card,
    CardBody
} from 'reactstrap';
import {
    FaSearch,
    FaCalendarAlt,
    FaTicketAlt
} from 'react-icons/fa';
import { MdDateRange, MdOutlineDeleteOutline } from 'react-icons/md';
import { FiEdit } from 'react-icons/fi';
import { IoEyeOutline } from 'react-icons/io5';

const CouponTable = ({ coupons, onEdit, onDelete, onView, onRefresh }) => {
    // State for search functionality
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredCoupons, setFilteredCoupons] = useState(coupons);

    // State for pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [couponsPerPage, setCouponsPerPage] = useState(10);

    // Filter coupons based on search term and status
    useEffect(() => {
        let filtered = [...coupons];

        // Apply search filter
        if (searchTerm) {
            filtered = filtered.filter(coupon =>
                coupon.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                coupon.discount_value.toString().includes(searchTerm) ||
                coupon.min_purchase.toString().includes(searchTerm) ||
                coupon.max_discount.toString().includes(searchTerm))
        }



        setFilteredCoupons(filtered);
        setCurrentPage(1); // Reset to first page when filters change
    }, [searchTerm, coupons]);

    // Get current coupons for pagination
    const indexOfLastCoupon = currentPage * couponsPerPage;
    const indexOfFirstCoupon = indexOfLastCoupon - couponsPerPage;
    const currentCoupons = filteredCoupons.slice(indexOfFirstCoupon, indexOfLastCoupon);
    const totalPages = Math.ceil(filteredCoupons.length / couponsPerPage);

    // Change page
    const paginate = (pageNumber) => setCurrentPage(pageNumber);


    // Render pagination items
    const renderPaginationItems = () => {
        const items = [];
        const maxVisiblePages = 5;
        let startPage, endPage;

        if (totalPages <= maxVisiblePages) {
            startPage = 1;
            endPage = totalPages;
        } else {
            const maxPagesBeforeCurrent = Math.floor(maxVisiblePages / 2);
            const maxPagesAfterCurrent = Math.ceil(maxVisiblePages / 2) - 1;

            if (currentPage <= maxPagesBeforeCurrent) {
                startPage = 1;
                endPage = maxVisiblePages;
            } else if (currentPage + maxPagesAfterCurrent >= totalPages) {
                startPage = totalPages - maxVisiblePages + 1;
                endPage = totalPages;
            } else {
                startPage = currentPage - maxPagesBeforeCurrent;
                endPage = currentPage + maxPagesAfterCurrent;
            }
        }

        // Previous button
        items.push(
            <PaginationItem key="prev" disabled={currentPage === 1}>
                <PaginationLink previous onClick={() => paginate(currentPage - 1)} />
            </PaginationItem>
        );

        // First page
        if (startPage > 1) {
            items.push(
                <PaginationItem key={1}>
                    <PaginationLink onClick={() => paginate(1)}>1</PaginationLink>
                </PaginationItem>
            );
            if (startPage > 2) {
                items.push(<PaginationItem key="ellipsis-start" disabled><PaginationLink>...</PaginationLink></PaginationItem>);
            }
        }

        // Page numbers
        for (let number = startPage; number <= endPage; number++) {
            items.push(
                <PaginationItem key={number} active={number === currentPage}>
                    <PaginationLink onClick={() => paginate(number)}>
                        {number}
                    </PaginationLink>
                </PaginationItem>
            );
        }

        // Last page
        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                items.push(<PaginationItem key="ellipsis-end" disabled><PaginationLink>...</PaginationLink></PaginationItem>);
            }
            items.push(
                <PaginationItem key={totalPages}>
                    <PaginationLink onClick={() => paginate(totalPages)}>{totalPages}</PaginationLink>
                </PaginationItem>
            );
        }

        // Next button
        items.push(
            <PaginationItem key="next" disabled={currentPage === totalPages}>
                <PaginationLink next onClick={() => paginate(currentPage + 1)} />
            </PaginationItem>
        );

        return items;
    };

    return (
        <Card className="border-0">

            <CardBody className="p-2 border-0">
                {/* Search and Filters Row */}
                <Row className="mb-4 g-3 d-flex justify-content-between">
                    <Col md={6} lg={4}>
                        <InputGroup>
                            <InputGroupText className="bg-white">
                                <FaSearch className="text-muted" />
                            </InputGroupText>
                            <Input
                                type="text"
                                placeholder="Search coupons..."
                                className="border-start-0"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </InputGroup>
                    </Col>
                    <Col md={6} lg={3} className="d-flex justify-content-end align-items-center">
                        <FormGroup className="mb-0 d-flex align-items-center">
                            <Label for="itemsPerPage" className="mb-0 mr-2 text-nowrap">Items per page:</Label>
                            <Input
                                type="select"
                                id="itemsPerPage"
                                value={couponsPerPage}
                                onChange={(e) => setCouponsPerPage(Number(e.target.value))}
                                className="form-select"
                            >
                                <option value={5}>Show 5</option>
                                <option value={10}>Show 10</option>
                                <option value={20}>Show 20</option>
                                <option value={50}>Show 50</option>
                            </Input>
                        </FormGroup>
                    </Col>

                </Row>

                {/* Coupons Table */}
                <div className="table-responsive">
                    <Table hover className="mb-0">
                        <thead className="">
                            <tr>
                                <th width="12%" className="align-middle">
                                    Coupon Code
                                </th>


                                <th width="8%" className="align-middle text-center">
                                    Discount
                                </th>


                                <th width="10%" className="align-middle">
                                    Min Purchase
                                </th>


                                <th width="12%" className="align-middle">
                                    Max Discount
                                </th>

                                <th width="12%" className="align-middle">
                                    Validity Period
                                </th>

                                <th width="12%" className="align-middle">
                                    Usage
                                </th>


                                <th width="10%" className="align-middle">
                                    Status
                                </th>

                                <th width="15%" className="align-middle text-center">
                                    Actions
                                </th>

                            </tr>
                        </thead>
                        <tbody>
                            {currentCoupons.length > 0 ? (
                                currentCoupons.map((coupon) => (
                                    <tr key={coupon.id} className="align-middle">

                                        <td>
                                            <div className="d-flex flex-column">
                                                <strong className="text-primary">{coupon.code}</strong>
                                                <small className="text-muted">
                                                    {coupon.discount_type === 'percentage' ? 'Percentage Discount' : 'Fixed Amount'}
                                                </small>
                                            </div>
                                        </td>


                                        <td className="text-center">
                                            <Badge color="primary-light" className="text-primary fs-6 py-2 px-3 rounded-pill">
                                                {coupon.discount_type === 'percentage' ? `${coupon.discount_value}% OFF` : `${coupon.discount_value}₹`}
                                            </Badge>
                                        </td>


                                        <td>
                                            <span className="fw-bold">₹{coupon.min_purchase}</span>
                                        </td>


                                        <td>
                                            <div className="d-flex flex-column">
                                                <span className="fw-bold">₹{coupon.max_discount}</span>
                                                {coupon.max_discount_note && (
                                                    <small className="text-muted">{coupon.max_discount_note}</small>
                                                )}
                                            </div>
                                        </td>


                                        <td>
                                            <div className="d-flex flex-column">
                                                <div className="d-flex align-items-center">
                                                    <FaCalendarAlt className="me-2 text-muted" />
                                                    <span>{new Date(coupon.valid_from).toLocaleDateString()}</span>
                                                </div>
                                                <div className="d-flex align-items-center">
                                                    <FaCalendarAlt className="me-2 text-muted" />
                                                    <span>{new Date(coupon.valid_to).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                        </td>

                                        <td>
                                            <div className="d-flex flex-column">
                                                <div className="d-flex justify-content-between mb-1">
                                                    <small className="text-muted">Used</small>
                                                    <small className="fw-bold">
                                                        {coupon.usage_count}/{coupon.usage_limit}
                                                    </small>
                                                </div>
                                                <div className="progress" style={{ height: '6px' }}>
                                                    <div
                                                        className="progress-bar bg-primary"
                                                        role="progressbar"
                                                        style={{ width: `${(coupon.usage_count / coupon.usage_limit) * 100}%` }}
                                                        aria-valuenow={coupon.usage_count}
                                                        aria-valuemin="0"
                                                        aria-valuemax={coupon.usage_limit}
                                                    ></div>
                                                </div>
                                            </div>
                                        </td>
                                        <td>
                                            <div className="d-flex flex-column">
                                                <Badge
                                                    color={coupon.is_active ? 'success-light' : 'secondary-light'}
                                                    className={`bg-${coupon.is_active ? 'success' : 'secondary'} fw-normal small rounded-pill`}
                                                >
                                                    {coupon.is_active ? 'Active' : 'Inactive'}
                                                </Badge>
                                                <div className="mt-0">
                                                    {coupon.only_new_user && (
                                                        <Badge color="info-light" className="text-info me-1">
                                                            New Users
                                                        </Badge>
                                                    )}
                                                    {coupon.free_shipping && (
                                                        <Badge color="warning-light" className="text-warning">
                                                            Free Shipping
                                                        </Badge>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="align-middle text-center">
                                            <div>
                                                <Button
                                                    color="bg-transparent w-auto border-0"

                                                    onClick={() => onView(coupon)}
                                                    id={`view-${coupon.id}`}
                                                >
                                                    <IoEyeOutline className='text-black' style={{ width: "18px", height: "18px" }} />

                                                </Button>
                                                <Button
                                                    color="bg-transparent w-auto border-0"
                                                    onClick={() => onEdit(coupon)}
                                                    id={`edit-${coupon.id}`}
                                                >
                                                    <FiEdit className='text-black' style={{ width: "16px", height: "16px" }} />

                                                </Button>
                                                <Button
                                                    color="bg-transparent w-auto border-0"
                                                    onClick={() => onDelete(coupon)}
                                                    id={`delete-${coupon.id}`}
                                                >
                                                    <MdOutlineDeleteOutline className='text-danger' style={{ width: "18px", height: "18px" }} />
                                                </Button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={8} className="text-center py-5">
                                        <div className="d-flex flex-column align-items-center">
                                            <FaTicketAlt className="text-muted mb-3" size={48} />
                                            <h5 className="text-muted">No coupons found</h5>

                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </Table>
                </div>

                {/* Pagination and Summary */}
                {filteredCoupons.length > 0 && (
                    <Row className="mt-4">
                        <Col md={6} className="d-flex align-items-center">
                            <div className="text-muted">
                                Showing <span className="fw-bold">{indexOfFirstCoupon + 1}</span> to{' '}
                                <span className="fw-bold">{Math.min(indexOfLastCoupon, filteredCoupons.length)}</span> of{' '}
                                <span className="fw-bold">{filteredCoupons.length}</span> coupons
                            </div>
                        </Col>
                        <Col md={6}>
                            <Pagination className="float-end mb-0">
                                {renderPaginationItems()}
                            </Pagination>
                        </Col>
                    </Row>
                )}
            </CardBody>
        </Card>
    );
};

export default CouponTable;