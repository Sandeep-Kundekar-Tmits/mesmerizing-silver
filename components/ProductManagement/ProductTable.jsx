import React, { useState, useEffect, useMemo } from 'react';
import {
  Table, Modal, ModalHeader, ModalBody, ModalFooter, Button,
  Input, InputGroup, InputGroupText, InputGroupAddon,
  Pagination, PaginationItem, PaginationLink, Row, Col,
  Badge, Alert, Card, CardHeader, CardBody, Spinner, FormGroup, Label
} from 'reactstrap';
import { FaSearch, FaEdit, FaTrash, FaPlus, FaTimes, FaStepBackward, FaStepForward } from 'react-icons/fa';
import { CiViewBoard } from 'react-icons/ci';
import { FiEdit } from 'react-icons/fi';
import { MdOutlineDeleteOutline } from 'react-icons/md';
import { FaBoxOpen } from 'react-icons/fa6';
import { IoEyeOutline } from 'react-icons/io5';

const ProductTable = ({ products = [], isLoading = false, error = null, onProductView, onDeleteProduct,onUpdateProduct }) => {


  // State management

  const [currentPage, setCurrentPage] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState(5);
  // Filter products based on search term

  const filtered = products?.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.style.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.material.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Pagination logic
  const pageCount = Math.ceil(filtered?.length / itemsPerPage);
  const indexOfLastItem = (currentPage + 1) * itemsPerPage;
  const indexOfFirstItem = currentPage * itemsPerPage;
  const currentItems = filtered?.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageClick = (page) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(0);
  };


  // pagination numbers
  const renderPaginationNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(0, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(pageCount - 1, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(0, endPage - maxVisiblePages + 1);
    }

    if (startPage > 0) {
      pages.push(
        <PaginationItem key="ellipsis-start" disabled>
          <PaginationLink>...</PaginationLink>
        </PaginationItem>
      );
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <PaginationItem active={i === currentPage} key={i}>
          <PaginationLink onClick={() => handlePageClick(i)}>
            {i + 1}
          </PaginationLink>
        </PaginationItem>
      );
    }

    if (endPage < pageCount - 1) {
      pages.push(
        <PaginationItem key="ellipsis-end" disabled>
          <PaginationLink>...</PaginationLink>
        </PaginationItem>
      );
    }

    return pages;
  };

  return (
    <Card className="border-0">


      <CardBody>
        {error && (
          <Alert color="danger" className="mb-3">
            {error.message || 'An error occurred while loading products'}
          </Alert>
        )}

        {/* Search and Controls */}
        <Row className="mb-3">
          <Col md={6} className="mb-2 mb-md-0">
            <FormGroup className="position-relative">
              <Label for="search" className="sr-only">Search</Label>
              <Input
                type="text"
                id="search"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(0);
                }}
                className="pl-3 pr-4"
              />
              <FaSearch className="position-absolute" style={{ right: '15px', top: '10px', color: '#6c757d' }} />
            </FormGroup>
          </Col>
          <Col md={6} className="d-flex justify-content-md-end align-items-center">
            <FormGroup className="mb-0 d-flex align-items-center">
              <Label for="itemsPerPage" className="mb-0 mr-2 text-nowrap">Items per page:</Label>
              <Input
                type="select"
                id="itemsPerPage"
                value={itemsPerPage}
                onChange={handleItemsPerPageChange}
                className="w-auto"
                bsSize="sm"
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
                <th>Name</th>
                <th>Style</th>
                <th>Material</th>
                <th>Price (₹)</th>
                <th>Weight</th>
                <th>Status</th>
                <th className="text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {currentItems?.length > 0 ? (
                currentItems?.map((product) => (
                  <tr key={product.id}>
                    <td className="align-middle">
                      <div className="font-weight-bold text-primary">{product.name}</div>
                      <div className="text-muted small">{product.sku}</div>
                    </td>
                    <td className="align-middle">
                      <Badge color="info" className="text-uppercase">{product.style}</Badge>
                    </td>
                    <td className="align-middle">{product.material}</td>
                    <td className="align-middle font-weight-bold">₹{product.deal_price.toFixed(2)}</td>
                    <td className="align-middle">{product.weight} {product.weight_unit}</td>
                    <td className="align-middle">
                      {product.in_stock ? (
                        <Badge color="success" pill>In Stock</Badge>
                      ) : (
                        <Badge color="danger" pill>Out of Stock</Badge>
                      )}
                    </td>
                    <td className="align-middle text-center">
                      <div>
                        <Button onClick={() => {
                          onProductView(product.id, product)
                        }} className='bg-transparent w-auto border-0' >
                          <IoEyeOutline className='text-black' style={{ width: "18px", height: "18px" }} /> 
                        </Button>
                        <Button className='bg-transparent border-0'  onClick={()=>{
                          onUpdateProduct(product,product?.id)
                        }} >
                          <FiEdit className='text-black' style={{ width: "16px", height: "16px" }} />
                           </Button>
                        <Button className='bg-transparent border-0'onClick={() => {
                          onDeleteProduct(product?.id)
                        }}>
                          <MdOutlineDeleteOutline className='text-danger' style={{ width: "18px", height: "18px" }} /> 
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center text-muted py-4">
                    <FaBoxOpen size={48} className="text-muted mb-3" />
                    <h5 className="text-muted">No products found</h5>
                    <p className="text-muted">
                      {searchTerm ? 'Try a different search term' : 'Add your first product to get started'}
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>

        {/* Pagination */}
        {!isLoading && filtered?.length > 0 && (
          <div className="d-flex justify-content-between align-items-center mt-3">
            <div className="text-muted small">
              Showing <strong>{indexOfFirstItem + 1}</strong> to{' '}
              <strong>{Math.min(indexOfLastItem, filtered?.length)}</strong> of{' '}
              <strong>{filtered?.length}</strong> products
            </div>
            <Pagination className="mb-0" size="sm">
              <PaginationItem disabled={currentPage <= 0}>
                <PaginationLink first onClick={() => setCurrentPage(0)}>
                  <FaStepBackward />
                </PaginationLink>
              </PaginationItem>

              <PaginationItem disabled={currentPage <= 0}>
                <PaginationLink previous onClick={() => setCurrentPage(currentPage - 1)} />
              </PaginationItem>

              {renderPaginationNumbers()}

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

export default ProductTable;