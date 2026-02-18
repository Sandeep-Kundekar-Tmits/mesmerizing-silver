import React from 'react';
import { Row, Col, Input, InputGroup, InputGroupText, Button } from 'reactstrap';
import { FaSearch, FaFilter, FaSyncAlt } from 'react-icons/fa';

const FiltersAndSearch = ({
  filterRole,
  setFilterRole,
  filterStatus,
  setFilterStatus,
  searchTerm,
  setSearchTerm,
  roles,
  onResetFilters
}) => {
  return (
    <Row className="mb-3 g-2 align-items-center">
      <Col xs={12} md={3}>
        <InputGroup>
          <InputGroupText>
            <FaFilter className="text-muted" />
          </InputGroupText>
          <Input
            type="select"
            value={filterRole}
            onChange={(e) => setFilterRole(e.target.value)}
            aria-label="Filter by role"
          >
            <option value="All">All Roles</option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </Input>
        </InputGroup>
      </Col>
      
      <Col xs={12} md={3}>
        <Input
          type="select"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          aria-label="Filter by status"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </Input>
      </Col>
      
      <Col xs={12} md={4}>
        <InputGroup>
          <InputGroupText>
            <FaSearch className="text-muted" />
          </InputGroupText>
          <Input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search users..."
            aria-label="Search users"
          />
        </InputGroup>
      </Col>
      
      <Col xs={12} md={2}>
        <Button 
          color="outline-secondary " 
          onClick={onResetFilters}
          className="w-100"
        >
          <FaSyncAlt className="me-1" />
          Reset
        </Button>
      </Col>
    </Row>
  );
};

export default FiltersAndSearch;