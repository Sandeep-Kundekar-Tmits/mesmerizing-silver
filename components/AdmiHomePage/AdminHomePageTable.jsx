"use client"
import { useState, useEffect, useMemo } from 'react';
import {
    FiUpload,
    FiPlus, FiSearch, FiChevronLeft,
    FiChevronRight, FiArrowUp, FiArrowDown
} from 'react-icons/fi';
import {
    Container, Row, Col, Card, CardHeader, CardBody, CardText, Button, Form, FormGroup,
    Input, InputGroup, InputGroupText, Table,
    Pagination, PaginationItem, PaginationLink,
} from 'reactstrap';
import BannerRow from '../Banners/BannerRow';

const AdminHomePageTable = ({ AllBanners, title, addBanner,onDelete, onEdit, onView }) => {
    // State for search
    const [searchTerm, setSearchTerm] = useState('');

    // State for pagination
    const [currentPage, setCurrentPage] = useState(1);
    const bannersPerPage = 3;



    // Process banners with search, sort and pagination
    const processedBanners = useMemo(() => {
        // Filter by search term
        let filtered = AllBanners.filter(banner =>
            banner.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
            banner.created_at.toLowerCase().includes(searchTerm.toLowerCase())
        );

        return filtered;
    }, [AllBanners, searchTerm]);

    // Get current banners for pagination
    const indexOfLastBanner = currentPage * bannersPerPage;
    const indexOfFirstBanner = indexOfLastBanner - bannersPerPage;
    const currentBanners = processedBanners.slice(indexOfFirstBanner, indexOfLastBanner);
    const totalPages = Math.ceil(processedBanners.length / bannersPerPage);

    return (
        <Container fluid className="py-4 border-0">
            <Row className="mb-4 border-0">
                <Col>
                    <Card className='border-0'>
                        <CardHeader className="bg-white border-bottom-0 py-3">
                            <Row className="align-items-center">
                                <Col md="6">
                                    <h3>{title}</h3>
                                    <CardText className="text-muted mb-0">Manage your website banners and promotions</CardText>
                                </Col>
                                <Col md="6" className="text-md-end">
                                    <Button
                                        onClick={addBanner}
                                        className="d-inline-flex btn-solid align-items-center rounded"
                                    >
                                        <FiPlus className="me-2" /> Upload Banner
                                    </Button>
                                </Col>
                            </Row>
                        </CardHeader>
                        <CardBody>
                            <Row className="mb-4">
                                <Col md="6" className="mb-3 mb-md-0">
                                    <InputGroup>
                                        <InputGroupText>
                                            <FiSearch />
                                        </InputGroupText>
                                        <Input
                                            type="text"
                                            placeholder="Search banners..."
                                            value={searchTerm}
                                            onChange={(e) => {
                                                setSearchTerm(e.target.value);
                                                setCurrentPage(1);
                                            }}
                                        />
                                    </InputGroup>
                                </Col>

                            </Row>

                            {currentBanners.length === 0 ? (
                                <Card className="text-center py-5">
                                    <CardBody>
                                        <div className="mx-auto mb-4" style={{ width: '64px', height: '64px' }}>
                                            <FiUpload className="w-100 h-100 text-muted" />
                                        </div>
                                        <h4 className="text-muted">No banners found</h4>
                                        <p className="text-muted mb-4">Try adjusting your search or upload a new banner.</p>
                                        {/* <Button
                                            color="primary"
                                        >
                                            <FiPlus className="me-2" /> Upload Banner
                                        </Button> */}
                                    </CardBody>
                                </Card>
                            ) : (
                                <div className="table-responsive">
                                    <Table hover className="mb-0">
                                        <thead>
                                            <tr>
                                                <th>Web Banner</th>
                                                <th>Mobile Banner</th>
                                                <th>Description</th>
                                                <th>Status</th>
                                                <th>Created At</th>
                                                <th>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {currentBanners.map((banner) => (
                                                <BannerRow banner={banner}
                                                    onDelete={onDelete}
                                                    onEdit={onEdit}
                                                    view={onView} />
                                            ))}
                                        </tbody>
                                    </Table>
                                </div>
                            )}

                            {processedBanners.length > bannersPerPage && (
                                <Row className="mt-4">
                                    <Col md="6" className="d-flex align-items-center">
                                        <p className="text-muted mb-0">
                                            Showing {indexOfFirstBanner + 1} to {Math.min(indexOfLastBanner, processedBanners.length)} of {processedBanners.length} banners
                                        </p>
                                    </Col>
                                    <Col md="6">
                                        <Pagination className="justify-content-md-end">
                                            <PaginationItem disabled={currentPage === 1}>
                                                <PaginationLink previous onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}>
                                                    <FiChevronLeft />
                                                </PaginationLink>
                                            </PaginationItem>

                                            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                                <PaginationItem active={page === currentPage} key={page}>
                                                    <PaginationLink onClick={() => setCurrentPage(page)}>
                                                        {page}
                                                    </PaginationLink>
                                                </PaginationItem>
                                            ))}

                                            <PaginationItem disabled={currentPage === totalPages}>
                                                <PaginationLink next onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}>
                                                    <FiChevronRight />
                                                </PaginationLink>
                                            </PaginationItem>
                                        </Pagination>
                                    </Col>
                                </Row>
                            )}
                        </CardBody>
                    </Card>
                </Col>
            </Row>



        </Container>
    );
};

export default AdminHomePageTable;