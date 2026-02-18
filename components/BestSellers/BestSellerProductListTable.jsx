"use client"
import React, { useState, useMemo } from 'react';
import {
    Table,
    Badge,
    Card,
    CardBody,
    Pagination,
    PaginationItem,
    PaginationLink,
    Input,
    Row,
    Col,
    FormGroup,
    Label,
    Button,
    Spinner
} from 'reactstrap';
import { FaBoxOpen, FaHashtag, FaSearch, FaStepBackward, FaStepForward, FaPlus } from 'react-icons/fa';
import { MdOutlineDeleteOutline } from 'react-icons/md';
import { IoEyeOutline } from 'react-icons/io5';
import AsyncSelect from 'react-select/async';
import { BASE_URL } from '@/constant';
import defaultImg from "../../public/default.jpg"
const BestSellerProductListTable = ({ data, ViewProduct, DeleteProduct, loadProductOptions, handleProductSelect, selectedProducts, handleAddProducts, addProductLoading }) => {
    // Table display controls
    const [currentPage, setCurrentPage] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');
    const [itemsPerPage, setItemsPerPage] = useState(10);
    const [selectedCategories, setSelectedCategories] = useState([]);


    // Filter data based ONLY on search term and selected categories (ignores multi-select)
    const tableDisplayData = useMemo(() => {
        return data?.filter(item => {
            const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                item.sku.toLowerCase().includes(searchTerm.toLowerCase());


            return matchesSearch;
        }) || [];
    }, [data, searchTerm, selectedCategories]);

    // Pagination logic (based only on table display data)
    const pageCount = Math.ceil(tableDisplayData.length / itemsPerPage);
    const currentPageData = tableDisplayData.slice(
        currentPage * itemsPerPage,
        (currentPage + 1) * itemsPerPage
    );

    const handlePageClick = (page) => {
        setCurrentPage(page);
    };

    const handleItemsPerPageChange = (e) => {
        setItemsPerPage(Number(e.target.value));
        setCurrentPage(0);
    };
    return (
        <Card className=" pt-0 mt-0 border-0">
            <CardBody>
                {/* Product Selection Section (Independent of table) */}
                <Row className="mb-3">
                    <Col md={8} className="mb-2 d-flex align-content-center">
                        <FormGroup className='w-75'>
                            <Label>Search Products to Add</Label>
                            <AsyncSelect
                                isMulti
                                loadOptions={loadProductOptions}
                                onChange={handleProductSelect}
                                value={selectedProducts}
                                placeholder="Type to search products..."
                                noOptionsMessage={() => "No products found"}
                                className="react-select-container"
                                classNamePrefix="react-select"
                            />
                        </FormGroup>
                        <div className='w-25 align-content-center'>
                            <Button
                                color="danger"
                                className='d-flex justify-content-center align-content-center align-self-center mt-3 ms-3 rounded-1'
                                onClick={handleAddProducts}
                                disabled={selectedProducts.length === 0}
                            >
                                {
                                    addProductLoading ?
                                        <Spinner>
                                            Loading...
                                        </Spinner> : "Add Selected"
                                }

                            </Button>
                        </div>
                    </Col>
                </Row>

                {/* Table Search and Filter Section */}
                <Row className="mb-3 border-top pt-3">
                    <Col md={6}>
                        <FormGroup>
                            <Label>Search Table</Label>
                            <Input
                                type="text"
                                placeholder="Search by name"
                                value={searchTerm}
                                onChange={(e) => {
                                    setSearchTerm(e.target.value);
                                    setCurrentPage(0);
                                }}
                            />
                        </FormGroup>
                    </Col>
                    {/* Table Controls Section */}
                    <Col md={6} className="d-flex justify-content-end align-items-end mb-2">
                        <FormGroup className="d-flex align-items-center">
                            <Label for="itemsPerPage" className="mb-0 mr-2">Items per page:</Label>
                            <Input
                                type="select"
                                id="itemsPerPage"
                                value={itemsPerPage}
                                onChange={handleItemsPerPageChange}
                                className="w-auto"
                            >
                                <option value={5}>5</option>
                                <option value={10}>10</option>
                                <option value={20}>20</option>
                                <option value={50}>50</option>
                            </Input>
                        </FormGroup>
                    </Col>
                </Row>

                {/* Table */}
                <div className="table-responsive">
                    <Table hover className="mb-0">
                        <thead>
                            <tr className="bg-light">
                                <th className="text-center" style={{ width: "5%" }}>
                                    <FaHashtag className="mr-1" />
                                    ID
                                </th>
                                <th className="text-left" style={{ width: "20%" }}>Product</th>
                                <th className="text-center" style={{ width: "10%" }}>MRP</th>
                                <th className="text-center" style={{ width: "10%" }}>Stock</th>
                                <th className="text-left" style={{ width: "30%" }}>Categories</th>
                                <th className="text-center" style={{ width: "15%" }}>Image</th>
                                <th className="text-center" style={{ width: "10%" }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {currentPageData.map((product) => (
                                <tr key={product.id}>
                                    <td className="font-weight-bold text-muted text-center">#{product.id}</td>
                                    <td className="text-left">
                                        <div className="font-weight-bold">{product.name}</div>
                                        <small className="text-muted">SKU: {product.sku}</small>
                                    </td>
                                    <td className="text-center">
                                        ₹{product.mrp}
                                    </td>
                                    <td className='text-center'>
                                        {product.in_stock ?
                                            <Badge color="success">In Stock</Badge> :
                                            <Badge color="danger">Out of Stock</Badge>
                                        }
                                    </td>
                                    <td className="text-left ">
                                        {product.product_category?.length > 0 ? product.product_category?.map((pc, index) => (
                                            <div key={index} className='d-flex gap-2'>
                                                <Badge color="info" className="mr-1">{pc.category.name}</Badge>
                                                <Badge color="secondary">{pc.sub_category.name}</Badge>
                                                {index < product.product_category.length - 1 && <br />}
                                            </div>
                                        )) : "---"}
                                    </td>
                                    <td className="text-center">
                                        <div className="d-flex justify-content-center">
                                            <img
                                                src={typeof product.first_image === "string" ? `${BASE_URL}/${product.first_image}` : defaultImg.src}
                                                alt={product.name}
                                                style={{
                                                    width: '50px',
                                                    height: '50px',
                                                    objectFit: 'cover',
                                                    borderRadius: '4px'
                                                }}
                                                className='border'
                                            />
                                        </div>
                                    </td>
                                    <td className="text-center">
                                        <div className="d-flex justify-content-center">
                                            <Button
                                                className='bg-transparent border-0'
                                                onClick={() => DeleteProduct(product)}
                                            >
                                                <MdOutlineDeleteOutline className='text-danger' style={{ width: "18px", height: "18px" }} />
                                            </Button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </Table>
                </div>

                {/* Empty State */}
                {tableDisplayData.length === 0 && (
                    <div className="text-center py-5">
                        <FaBoxOpen size={48} className="text-muted mb-3" />
                        <h5 className="text-muted">No products found</h5>
                        <p className="text-muted">Try adjusting your search or filter criteria</p>
                    </div>
                )}

                {/* Pagination */}
                {tableDisplayData.length > 0 && (
                    <div className="d-flex justify-content-between align-items-center mt-3">
                        <div className="text-muted">
                            Showing {currentPage * itemsPerPage + 1} to{' '}
                            {Math.min((currentPage + 1) * itemsPerPage, tableDisplayData.length)} of{' '}
                            {tableDisplayData.length} entries
                        </div>
                        <Pagination className="mb-0">
                            <PaginationItem disabled={currentPage <= 0}>
                                <PaginationLink first onClick={() => setCurrentPage(0)}>
                                    <FaStepBackward />
                                </PaginationLink>
                            </PaginationItem>

                            <PaginationItem disabled={currentPage <= 0}>
                                <PaginationLink previous onClick={() => setCurrentPage(currentPage - 1)} />
                            </PaginationItem>

                            {[...Array(pageCount)]?.map((_, i) => (
                                <PaginationItem active={i === currentPage} key={i}>
                                    <PaginationLink onClick={() => handlePageClick(i)}>
                                        {i + 1}
                                    </PaginationLink>
                                </PaginationItem>
                            ))}

                            <PaginationItem disabled={currentPage >= pageCount - 1}>
                                <PaginationLink next onClick={() => setCurrentPage(currentPage + 1)} />
                            </PaginationItem>

                            <PaginationItem disabled={currentPage >= pageCount - 1}>
                                <PaginationLink last onClick={() => setCurrentPage(pageCount - 1)}>
                                    <FaStepForward />
                                </PaginationLink>
                            </PaginationItem>
                        </Pagination>
                    </div>
                )}
            </CardBody>
        </Card>
    );
};

export default BestSellerProductListTable;