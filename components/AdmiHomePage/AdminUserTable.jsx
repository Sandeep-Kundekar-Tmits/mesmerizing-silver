import React, { useState, useEffect } from 'react';
import {
    Table,
    Badge,
    Input,
    InputGroup,
    InputGroupText,
    Row,
    Col,
    Card,
    CardBody,
    Collapse,
    Button,
} from 'reactstrap';
import { FaSearch, FaUserAlt } from 'react-icons/fa';
import { MdExpandMore, MdExpandLess } from 'react-icons/md';

const AdminUserTable = ({ users, totalcount, loadMoreUsers, UsernextLoading }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredUsers, setFilteredUsers] = useState(users);
    const [expandedRows, setExpandedRows] = useState({});

    // 🔍 Search filter
    useEffect(() => {
        const filtered = users.filter(user =>
            (user.user_name?.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (user.email_id?.toLowerCase().includes(searchTerm.toLowerCase())) ||
            (user.phone_number?.includes(searchTerm))
        );
        setFilteredUsers(filtered);
    }, [searchTerm, users]);

    // 🔽 Expand/collapse row
    const toggleRow = (userId) => {
        setExpandedRows(prev => ({
            ...prev,
            [userId]: !prev[userId]
        }));
    };

    return (
        <Card className="shadow-sm border-0">
            <CardBody className="p-4">
                {/* 🔍 Search Input */}
                <Row className="mb-4 d-flex justify-content-between">
                    <Col md={6} lg={4}>
                        <InputGroup>
                            <InputGroupText className="bg-white border-end-0">
                                <FaSearch className="text-muted" />
                            </InputGroupText>
                            <Input
                                type="text"
                                placeholder="Search by name, email, or phone..."
                                className="border-start-0"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </InputGroup>
                    </Col>
                </Row>

                {/* 📋 Users Table */}
                <div style={{ maxHeight: "70vh", overflowY: "auto", position: "relative" }}>
                    <Table
                        hover
                        responsive
                        className="align-middle mb-0"
                        style={{ minWidth: "900px" }}
                    >
                        {/* ==== Sticky Table Head ==== */}
                        <thead className="table-light">
                            <tr style={{ position: "sticky", top: 0, zIndex: 1 }} className='text-muted text-uppercase small'>
                                <th className="py-3">User</th>
                                <th className="py-3">Email</th>
                                <th className="py-3">Phone</th>
                                <th className="py-3">Status</th>
                                <th className="py-3">Verified</th>
                                <th className="py-3">Created</th>
                                <th className="text-center py-3">Details</th>
                            </tr>
                        </thead>

                        {/* ==== Table Body ==== */}
                        <tbody>
                            {filteredUsers.length > 0 ? (
                                filteredUsers.map((user) => (
                                    <React.Fragment key={user.id}>
                                        <tr className="align-middle">
                                            <td className="py-3">
                                                <div className="d-flex align-items-center">
                                                    <FaUserAlt className="me-2 text-primary" />
                                                    <strong className="text-dark">{user.user_name || "N/A"}</strong>
                                                </div>
                                            </td>
                                            <td className="py-3 text-secondary">{user.email_id || "N/A"}</td>
                                            <td className="py-3 text-secondary">
                                                {user.phone_code} {user.phone_number}
                                            </td>
                                            <td className="py-3">
                                                <Badge pill color={user.is_active ? "success" : "secondary"}>
                                                    {user.is_active ? "Active" : "Inactive"}
                                                </Badge>
                                            </td>
                                            <td className="py-3">
                                                <Badge pill color={user.is_verified ? "primary" : "warning"}>
                                                    {user.is_verified ? "Verified" : "Not Verified"}
                                                </Badge>
                                            </td>
                                            <td className="py-3 text-secondary">{new Date(user.created_at).toLocaleDateString()}</td>
                                            <td className="text-center py-3">
                                                <Button
                                                    color="link"
                                                    className="p-0 text-decoration-none"
                                                    onClick={() => toggleRow(user.id)}
                                                    aria-expanded={expandedRows[user.id]}
                                                >
                                                    {expandedRows[user.id] ? (
                                                        <MdExpandLess size={24} className="text-muted" />
                                                    ) : (
                                                        <MdExpandMore size={24} className="text-muted" />
                                                    )}
                                                </Button>
                                            </td>
                                        </tr>

                                        {/* ==== Expandable Row ==== */}
                                        <tr className={`collapse-row ${expandedRows[user.id] ? 'show' : ''}`}>
                                            <td colSpan="7" className="p-0 border-0 bg-light">
                                                <Collapse isOpen={expandedRows[user.id]}>
                                                    <CardBody className="py-4 px-5">
                                                        <h6 className="fw-bold text-uppercase text-dark mb-3">Additional Details</h6>
                                                        {user.profile && user.profile.length > 0 ? (
                                                            user.profile.map((profile, index) => (
                                                                <div key={profile.id} className="mb-3 p-3 border rounded bg-white">
                                                                    <h6 className="fw-bold mb-2 text-primary">
                                                                        Address {index + 1}
                                                                    </h6>
                                                                    <Row>
                                                                        <Col md={6} lg={4} className="mb-2">
                                                                            <strong className="d-block text-secondary">Full Name:</strong>
                                                                            {profile.full_name || "N/A"}
                                                                        </Col>
                                                                        <Col md={6} lg={4} className="mb-2">
                                                                            <strong className="d-block text-secondary">Alt Phone:</strong>
                                                                            {profile.alt_phone_code || "N/A"} {profile.alt_phone_number || "N/A"}
                                                                        </Col>
                                                                        <Col md={12} lg={4} className="mb-2">
                                                                            <strong className="d-block text-secondary">Address:</strong>
                                                                            {profile.address || "N/A"}
                                                                        </Col>
                                                                        <Col md={6} lg={4} className="mb-2">
                                                                            <strong className="d-block text-secondary">City:</strong>
                                                                            {profile.city || "N/A"}
                                                                        </Col>
                                                                        <Col md={6} lg={4} className="mb-2">
                                                                            <strong className="d-block text-secondary">State:</strong>
                                                                            {profile.state || "N/A"}
                                                                        </Col>
                                                                        <Col md={6} lg={4} className="mb-2">
                                                                            <strong className="d-block text-secondary">Pincode:</strong>
                                                                            {profile.pincode || "N/A"}
                                                                        </Col>
                                                                        <Col md={6} lg={4} className="mb-2">
                                                                            <strong className="d-block text-secondary">Country:</strong>
                                                                            {profile.country?.name || "N/A"}
                                                                        </Col>
                                                                        <Col md={6} lg={4} className="mb-2">
                                                                            <strong className="d-block text-secondary">Type:</strong>
                                                                            {profile.address_type || "N/A"}
                                                                        </Col>
                                                                        <Col md={6} lg={4} className="mb-2">
                                                                            <strong className="d-block text-secondary">Landmark:</strong>
                                                                            {profile.landmark || "N/A"}
                                                                        </Col>
                                                                    </Row>
                                                                </div>
                                                            ))
                                                        ) : (
                                                            <div className="text-center text-muted py-3">
                                                                No profile details available.
                                                            </div>
                                                        )}
                                                    </CardBody>
                                                </Collapse>
                                            </td>
                                        </tr>
                                    </React.Fragment>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={7} className="text-center py-5">
                                        <FaUserAlt size={40} className="text-muted mb-3" />
                                        <h5 className="text-muted">No users found</h5>
                                        <p className="text-muted small">Try adjusting your search or loading more users.</p>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </Table>
                </div>

                {/* 🔽 Load More Button */}
                {users.length < totalcount && (
                    <div className="d-flex justify-content-center mt-4">
                        <Button
                            color="primary"
                            className="rounded-pill px-4 py-2"
                            onClick={() => loadMoreUsers()}
                            disabled={UsernextLoading}
                        >
                            {UsernextLoading ? (
                                <>
                                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                                    Loading...
                                </>
                            ) : (
                                "Load More"
                            )}
                        </Button>
                    </div>
                )}
            </CardBody>
        </Card>
    );
};

export default AdminUserTable;