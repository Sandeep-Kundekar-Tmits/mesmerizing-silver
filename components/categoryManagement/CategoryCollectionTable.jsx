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

const CategoryCollectionTable = ({ data, UpdateCategory, ViewCategory, DeleteCategory, viewBanner }) => {
    const [currentPage, setCurrentPage] = useState(0);
    const [searchTerm, setSearchTerm] = useState('');
    const [itemsPerPage, setItemsPerPage] = useState(10);

    // Filter data based on search term
    const filteredData = data?.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.slug.toLowerCase().includes(searchTerm.toLowerCase())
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
                                <th className="text-center" style={{ width: "5%" }}>
                                    <FaHashtag className="mr-1" />
                                    ID
                                </th>
                                <th className="text-left" style={{ width: "15%" }}>Collection Name</th>
                                <th className="text-left" style={{ width: "15%" }}>
                                    <FaLink className="mr-1" />
                                    Slug
                                </th>
                                <th className="text-center" style={{ width: "10%" }}>Banners</th>
                                <th className="text-center" style={{ width: "8%" }}>Is Active</th>
                                <th className="text-center" style={{ width: "10%" }}>Menu Display</th>
                                <th className="text-center" style={{ width: "10%" }}>Home Featured</th>
                                <th className="text-center" style={{ width: "10%" }}>Is Home Icon</th>
                                <th className="text-center" style={{ width: "17%" }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pageData.map((collection) => (
                                <tr key={collection.id}>
                                    <td className="font-weight-bold text-muted text-center">#{collection.id}</td>
                                    <td className="text-left">
                                        <div className="font-weight-bold">{collection.name}</div>
                                    </td>
                                    <td className="text-left">
                                        <code className="text-info" style={{ fontSize: "14px" }}>{collection.slug}</code>
                                    </td>
                                    <td className="text-center">
                                        <button
                                            className='bg-transparent border-0 text-primary'
                                            onClick={() => viewBanner(collection.id, collection)}
                                        >
                                            View
                                        </button>
                                    </td>
                                    <td className='text-center'>
                                        {collection?.is_active ?
                                            <Badge color="success">true</Badge> :
                                            <Badge color="danger">false</Badge>
                                        }
                                    </td>
                                    <td className='text-center'>
                                        {collection?.menu_display ?
                                            <Badge color="success">true</Badge> :
                                            <Badge color="danger">false</Badge>
                                        }
                                    </td>
                                    <td className='text-center'>
                                        {collection?.home_featured ?
                                            <Badge color="success">true</Badge> :
                                            <Badge color="danger">false</Badge>
                                        }
                                    </td>
                                    <td className='text-center'>
                                        {collection?.home_icons ?
                                            <Badge color="success">true</Badge> :
                                            <Badge color="danger">false</Badge>
                                        }
                                    </td>
                                    <td className="text-center">
                                        <div className="d-flex justify-content-center">
                                            <Button
                                                className='bg-transparent border-0'
                                                onClick={() => ViewCategory(collection.id)}
                                            >
                                                <IoEyeOutline className='text-black' style={{ width: "18px", height: "18px" }} />
                                            </Button>
                                            <Button
                                                className='bg-transparent border-0'
                                                onClick={() => UpdateCategory(collection.id, collection)}
                                            >
                                                <FiEdit className='text-black' style={{ width: "16px", height: "16px" }} />
                                            </Button>
                                            <Button
                                                className='bg-transparent border-0'
                                                onClick={() => DeleteCategory(collection.id)}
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

export default CategoryCollectionTable;