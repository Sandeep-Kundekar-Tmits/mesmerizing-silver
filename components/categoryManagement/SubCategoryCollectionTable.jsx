"use client"
import React, { useState } from 'react';
import {
  Table,
  Badge,
  Card,
  CardHeader,
  CardBody,
  Pagination,
  PaginationItem,
  PaginationLink,
  Input,
  Row,
  Col,
  FormGroup,
  Label,
  Button
} from 'reactstrap';
import { FaTag, FaBoxOpen, FaHashtag, FaLink, FaSearch, FaStepBackward, FaStepForward } from 'react-icons/fa';
import { CiViewBoard } from 'react-icons/ci';
import { FiEdit } from 'react-icons/fi';
import { MdOutlineDeleteOutline } from 'react-icons/md';
import { IoEyeOutline } from 'react-icons/io5';

const SubCategoryCollectionTable = ({ data, UpdateCategory, ViewCategory, DeleteCategory,onView }) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState(10);

  // Filter data based on search term
  const filteredData = data?.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.slug.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.categories.some(cat =>
      cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.slug.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  // Pagination logic
  const pageCount = Math.ceil(filteredData.length / itemsPerPage);
  const pageData = filteredData.slice(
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


  //  handle update function


  return (
    <Card className="shadow-sm border-0">

      <CardBody>
        {/* Search and Controls */}
        <Row className="mb-3">
          <Col md={6} className="mb-2 mb-md-0">
            <FormGroup className="position-relative">
              <Label for="search" className="sr-only">Search</Label>
              <Input
                type="text"
                id="search"
                placeholder="Search collections or categories..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(0);
                }}
              />
              <FaSearch className="position-absolute" style={{ right: '15px', top: '10px', color: '#6c757d' }} />
            </FormGroup>
          </Col>
          <Col md={6} className="d-flex justify-content-md-end align-items-center">
            <FormGroup className="mb-0 d-flex align-items-center">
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
                <th className="w-10">
                  <FaHashtag className="mr-1" />
                  ID
                </th>
                <th className="w-25">Collection Name</th>
                <th className="w-20">
                  <FaLink className="mr-1" />
                  Slug
                </th>
                <th className="w-45">Categories</th>
                <th className="">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageData.map((collection) => (
                <tr key={collection.id}>
                  <td className="font-weight-bold text-muted">#{collection.id}</td>
                  <td>
                    <div className="font-weight-bold">{collection.name}</div>
                  </td>
                  <td>
                    <code className="text-info" style={{ fontSize: "14px" }}>{collection.slug}</code>
                  </td>
                  <td>
                    <div className="d-flex flex-wrap">
                      {collection.categories.map((category) => (
                        <Badge
                          key={category.id}
                          color="light"
                          className="mr-2 mb-2 d-flex align-items-center shadow-sm mx-2"
                          style={{
                            border: '1px solid #e0e0e0',
                            borderRadius: '8px',
                            fontSize: "14px"
                          }}
                        >
                          <div>
                            {/* <div className="font-weight-bold text-black">{category.name}</div> */}
                            <div className="text-muted small">{category.slug}</div>
                          </div>
                        </Badge>
                      ))}
                    </div>
                  </td>
                  <td>
                    <div className='d-flex'>
                      <Button className='bg-transparent border-0 '  onClick={() => {
                        ViewCategory(collection.id)
                      }}>
                        <IoEyeOutline className='text-black' style={{ width: "18px", height: "18px" }} /> </Button>
                      <Button className='bg-transparent border-0'  onClick={() => {
                        UpdateCategory(collection.id, collection)
                      }}>
                        <FiEdit className='text-black' style={{ width: "16px", height: "16px" }} /> </Button>
                      <Button className=' border-0 bg-transparent'  onClick={() => {
                        DeleteCategory(collection.id)
                      }} >
                        <MdOutlineDeleteOutline className='text-danger' style={{ width: "18px", height: "18px" }}/> </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>

        {/* Empty State */}
        {filteredData.length === 0 && (
          <div className="text-center py-5">
            <FaBoxOpen size={48} className="text-muted mb-3" />
            <h5 className="text-muted">No collections found</h5>
            <p className="text-muted">Create your first collection to get started</p>
          </div>
        )}

        {/* Pagination */}
        {filteredData.length > 0 && (
          <div className="d-flex justify-content-between align-items-center mt-3">
            <div className="text-muted">
              Showing {currentPage * itemsPerPage + 1} to{' '}
              {Math.min((currentPage + 1) * itemsPerPage, filteredData.length)} of{' '}
              {filteredData.length} entries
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

              {[...Array(pageCount)].map((_, i) => (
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

export default SubCategoryCollectionTable;