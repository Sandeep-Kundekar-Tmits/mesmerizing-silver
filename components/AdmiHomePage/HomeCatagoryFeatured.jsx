"use client"
import React, { useState, useMemo, useCallback } from 'react';
import {
    Table,
    Button,
    Collapse,
    Input,
    InputGroup,
    InputGroupText,
    Pagination,
    PaginationItem,
    PaginationLink,
    Badge,
    Card,
    CardBody,
    Row,
    Col
} from 'reactstrap';
import {
    FiPlus, FiSearch, FiChevronDown, FiChevronRight, FiBox,
    FiEdit, FiChevronLeft, FiChevronRight as FiChevronRightIcon
} from 'react-icons/fi';
import { MdOutlineDeleteOutline } from 'react-icons/md';
import { BASE_URL } from '@/constant';
import { FaLongArrowAltDown } from 'react-icons/fa';
import { IoIosArrowDown } from 'react-icons/io';

const HomeCatagoryFeatured = ({ featuredProducts = [], DeleteEnteirCategory, DeleteParticularProduct }) => {
    // State management
    const [expandedCategories, setExpandedCategories] = useState({});
    const [searchTerm, setSearchTerm] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;

    // Memoized filtered data
    const filteredData = useMemo(() => {
        if (!searchTerm) return featuredProducts;

        return featuredProducts?.filter(category => {
            const categoryMatch = category.category.toLowerCase().includes(searchTerm.toLowerCase());
            const productMatch = category.products.some(product =>
                product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.sku.toLowerCase().includes(searchTerm.toLowerCase())
            );
            return categoryMatch || productMatch;
        });
    }, [featuredProducts, searchTerm]);

    // Pagination calculations
    const { currentItems, totalPages, indexOfFirstItem, indexOfLastItem } = useMemo(() => {
        const indexOfLastItem = currentPage * itemsPerPage;
        const indexOfFirstItem = indexOfLastItem - itemsPerPage;
        const currentItems = filteredData?.slice(indexOfFirstItem, indexOfLastItem);
        const totalPages = Math.ceil(filteredData?.length / itemsPerPage);
        return { currentItems, totalPages, indexOfFirstItem, indexOfLastItem };
    }, [filteredData, currentPage]);

    // Memoized toggle function
    const toggleCategory = useCallback((categoryName) => {
        setExpandedCategories(prev => ({
            ...prev,
            [categoryName]: !prev[categoryName]
        }));
    }, []);

    // Handler for search term changes
    const handleSearchChange = useCallback((e) => {
        setSearchTerm(e.target.value);
        setCurrentPage(1);
    }, []);

    // Pagination handler
    const paginate = useCallback((pageNumber) => {
        setCurrentPage(pageNumber);
    }, []);

    // Render helpers
    const renderProductImage = (image, alt, size = '70px') => (
        image ? (
            <img
                src={`${BASE_URL}/${image}`}
                alt={alt}
                className="img-thumbnail"
                style={{ width: size, height: size, objectFit: 'cover' }}
                loading="lazy"
            />
        ) : (
            <div className="text-muted small">No image</div>
        )
    );

    const renderStockBadge = (inStock) => (
        <Badge color={inStock ? "success" : "danger"} pill className="px-2 py-1">
            {inStock ? "In Stock" : "Out of Stock"}
        </Badge>
    );

    return (
        <div className="admin-products-container">
            <Card className="border-0">
                <CardBody>
                    {/* Search and items per page controls */}
                    <Row className="mb-4">
                        <Col md={6} className="mb-3 mb-md-0">
                            <InputGroup className="search-bar">
                                <InputGroupText className="bg-white border-right-0">
                                    <FiSearch className="text-muted" />
                                </InputGroupText>
                                <Input
                                    type="text"
                                    placeholder="Search categories or products..."
                                    value={searchTerm}
                                    onChange={handleSearchChange}
                                    className="border-left-0"
                                />
                            </InputGroup>
                        </Col>
                    </Row>

                    {/* Main table */}
                    <div className="table-responsive">
                        <Table hover className="mb-0">
                            <thead className="thead-light">
                                <tr>
                                    <th style={{ width: '40%' }}>Category</th>
                                    <th style={{ width: '15%' }}>Product Count</th>
                                    <th style={{ width: '30%' }}>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {currentItems?.map((category) => (
                                    <React.Fragment key={category.category}>
                                        {/* Category row */}
                                        <tr
                                            style={{ cursor: 'pointer' }}
                                            className={expandedCategories[category.category] ? 'table-active' : ''}
                                        >
                                            <td>
                                                <strong>{category.category}</strong>
                                            </td>
                                            <td className=''>
                                                {category.products?.length}
                                            </td>
                                            <td>
                                                {/* <Button color="link" className="p-0 me-2">
                                                    <FiEdit className="text-primary" style={{ width: "16px", height: "16px" }} />
                                                </Button> */}
                                                <Button color="link" className="p-0" onClick={() => DeleteEnteirCategory(category)}>
                                                    <MdOutlineDeleteOutline className="text-danger" style={{ width: "18px", height: "18px" }} />
                                                </Button>
                                            </td>
                                            <td onClick={() => toggleCategory(category.category)}>
                                                {expandedCategories[category.category] ? (
                                                    <FiChevronDown className="mr-2 text-muted" />
                                                ) : (
                                                    <FiChevronRight className="mr-2 text-muted" />
                                                )}
                                            </td>
                                        </tr>

                                        {/* Products sub-table */}
                                        <tr>
                                            <td colSpan="4" className="p-0">
                                                <Collapse isOpen={expandedCategories[category.category]}>
                                                    <div className="p-3">
                                                        <h6 className="mb-3 d-flex align-items-center">
                                                            <FiBox className="mr-2" />
                                                            Products in {category.category}
                                                        </h6>
                                                        <Table responsive className="mb-0 bg-white">
                                                            <thead>
                                                                <tr>
                                                                    <th>Image</th>
                                                                    <th>Mobile Image</th>
                                                                    <th>Name</th>
                                                                    <th>SKU</th>
                                                                    <th>MRP</th>
                                                                    <th>Stock</th>
                                                                    <th>Action</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {category.products?.map((product) => (
                                                                    <tr key={product.sku}>
                                                                        <td>
                                                                            {renderProductImage(product.first_image, product.name)}
                                                                        </td>
                                                                        <td>
                                                                            {renderProductImage(product.first_image_m, product.name, '50px')}
                                                                        </td>
                                                                        <td>
                                                                            <div className="font-weight-bold">{product.name}</div>
                                                                            <div className="small text-muted">{product.style}</div>
                                                                        </td>
                                                                        <td className="text-monospace">{product.sku}</td>
                                                                        <td className="font-weight-bold">₹{product.mrp}</td>
                                                                        <td>
                                                                            {renderStockBadge(product.in_stock)}
                                                                        </td>
                                                                        <td>
                                                                            {/* <Button color="link" className="p-0 me-2">
                                                    <FiEdit className="text-primary" style={{ width: "16px", height: "16px" }} />
                                                </Button> */}
                                                                            <Button color="link" className="p-0" onClick={() => DeleteParticularProduct({ ...product, category_id: category?.category_id })}>
                                                                                <MdOutlineDeleteOutline className="text-danger" style={{ width: "18px", height: "18px" }} />
                                                                            </Button>
                                                                        </td>
                                                                    </tr>
                                                                ))}

                                                                {category.products?.length === 0 && (
                                                                    <tr>
                                                                        <td colSpan="7" className="text-center text-muted py-4">
                                                                            <FiBox size={24} className="mb-2" />
                                                                            <div>No products in this category</div>
                                                                        </td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </Table>
                                                    </div>
                                                </Collapse>
                                            </td>
                                        </tr>
                                    </React.Fragment>
                                ))}
                            </tbody>
                        </Table>
                    </div>

                    {/* Pagination and summary */}
                    <Row className="mt-4 align-items-center">
                        <Col md={6} className="mb-3 mb-md-0">
                            <div className="text-muted small">
                                Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredData?.length)} of {filteredData?.length} categories
                            </div>
                        </Col>

                        <Col md={6}>
                            {filteredData?.length > itemsPerPage && (
                                <Pagination className="justify-content-md-end mb-0">
                                    <PaginationItem disabled={currentPage === 1}>
                                        <PaginationLink previous onClick={() => paginate(currentPage - 1)}>
                                            <FiChevronLeft size={14} />
                                        </PaginationLink>
                                    </PaginationItem>

                                    {Array.from({ length: totalPages }, (_, i) => i + 1)?.map(number => (
                                        <PaginationItem active={number === currentPage} key={number}>
                                            <PaginationLink onClick={() => paginate(number)}>
                                                {number}
                                            </PaginationLink>
                                        </PaginationItem>
                                    ))}

                                    <PaginationItem disabled={currentPage === totalPages}>
                                        <PaginationLink next onClick={() => paginate(currentPage + 1)}>
                                            <FiChevronRightIcon size={14} />
                                        </PaginationLink>
                                    </PaginationItem>
                                </Pagination>
                            )}
                        </Col>
                    </Row>
                </CardBody>
            </Card>
        </div>
    );
};

export default React.memo(HomeCatagoryFeatured);