import React, { useState } from 'react';
import {
  Table, Card, CardBody, Alert,
  Pagination, PaginationItem, PaginationLink, Row, Col,
  Badge, Input, FormGroup, Label
} from 'reactstrap';
import { FaSearch, FaBoxOpen, FaStepBackward, FaStepForward } from 'react-icons/fa';

const SubscribeTable = ({ subscriptions = [], isLoading = false, error = null }) => {

  const [currentPage, setCurrentPage] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [itemsPerPage, setItemsPerPage] = useState(5);

  const filteredSubscriptions = subscriptions?.filter(sub =>
    sub.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pageCount = Math.ceil(filteredSubscriptions?.length / itemsPerPage);
  const indexOfLastItem = (currentPage + 1) * itemsPerPage;
  const indexOfFirstItem = currentPage * itemsPerPage;
  const currentItems = filteredSubscriptions?.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageClick = (page) => {
    setCurrentPage(page);
  };

  const handleItemsPerPageChange = (e) => {
    setItemsPerPage(Number(e.target.value));
    setCurrentPage(0);
  };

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
            {error.message || 'An error occurred while loading subscriptions'}
          </Alert>
        )}

        <Row className="mb-3">
          <Col md={6} className="mb-2 mb-md-0">
            <FormGroup className="position-relative">
              <Label for="search" className="sr-only">Search</Label>
              <Input
                type="text"
                id="search"
                placeholder="Search by email..."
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
              <Label for="itemsPerPage" className="mb-0 me-2 text-nowrap">Items per page:</Label>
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

        <div className="table-responsive">
          <Table hover className="mb-0">
            <thead>
              <tr className="bg-light">
                <th>Email</th>
                <th>Subscribed On</th>
              </tr>
            </thead>
            <tbody>
              {currentItems?.length > 0 ? (
                currentItems?.map((sub) => (
                  <tr key={sub.id}>
                    <td className="align-middle">
                      {sub.email ? (
                        <div className="font-weight-bold text-primary">{sub.email}</div>
                      ) : (
                        <Badge color="warning">No Email Provided</Badge>
                      )}
                    </td>
                    <td className="align-middle">{new Date(sub.created_at).toLocaleString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="2" className="text-center text-muted py-4">
                    <FaBoxOpen size={48} className="text-muted mb-3" />
                    <h5 className="text-muted">No subscriptions found</h5>
                    <p className="text-muted">
                      {searchTerm ? 'Try a different search term' : 'No one has subscribed yet.'}
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </Table>
        </div>

        {!isLoading && filteredSubscriptions?.length > 0 && (
          <div className="d-flex justify-content-between align-items-center mt-3">
            <div className="text-muted small">
              Showing <strong>{indexOfFirstItem + 1}</strong> to{' '}
              <strong>{Math.min(indexOfLastItem, filteredSubscriptions?.length)}</strong> of{' '}
              <strong>{filteredSubscriptions?.length}</strong> subscriptions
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

export default SubscribeTable;