"use client"
import React, { useState, useEffect } from 'react';
import {
  Container,
  Row,
  Col,
  Button,
  Card,
  CardHeader,
  CardBody,
  Nav,
  NavItem,
  NavLink,
  TabContent,
  TabPane,
  Badge,
  Alert
} from 'reactstrap';
import classnames from 'classnames';
import { FaUserPlus, FaUsers, FaHistory, FaSignInAlt } from 'react-icons/fa';

// Components


// Mock data (replace with API calls)
import { dummyUsers, dummyActivityLogs, dummyLoginHistory, roles } from '../../../../constant/mockData';
import FiltersAndSearch from '../../../../components/backendOfficeManagement/FilterAndSearch';
import UsersTable from '../../../../components/backendOfficeManagement/UserTable';
import PaginationControls from '../../../../components/backendOfficeManagement/PaginationControls';
import ActivityLogs from '../../../../components/backendOfficeManagement/ActivityLogs';
import LoginHistory from '../../../../components/backendOfficeManagement/LoginHistory';
import UserModal from '../../../../components/backendOfficeManagement/UserModal';

const BackOfficeUserManagement = () => {
  // Users state
  const [users, setUsers] = useState(dummyUsers);
  const [filteredUsers, setFilteredUsers] = useState(dummyUsers);
  
  // Modal control
  const [modalOpen, setModalOpen] = useState(false);
  const [editUser, setEditUser] = useState(null);
  
  // Tabs state
  const [activeTab, setActiveTab] = useState('users');
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [activityPage, setActivityPage] = useState(1);
  const [loginPage, setLoginPage] = useState(1);
  const PAGE_SIZE = 5;
  
  // Filters
  const [filterRole, setFilterRole] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Loading states
  const [loading, setLoading] = useState({
    users: false,
    activity: false,
    loginHistory: false
  });
  const [error, setError] = useState(null);

  // Apply filters whenever they change
  useEffect(() => {
    setLoading(prev => ({ ...prev, users: true }));
    
    const filtered = users.filter(user => {
      const matchesRole = filterRole === 'All' || user.role === filterRole;
      const matchesStatus = filterStatus === 'All' || user.status === filterStatus;
      const matchesSearch = 
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) || 
        user.email.toLowerCase().includes(searchTerm.toLowerCase());
      
      return matchesRole && matchesStatus && matchesSearch;
    });
    
    setFilteredUsers(filtered);
    setCurrentPage(1);
    setLoading(prev => ({ ...prev, users: false }));
  }, [users, filterRole, filterStatus, searchTerm]);

  // Handlers
  const toggleModal = () => setModalOpen(!modalOpen);

  const handleAddUser = () => {
    setEditUser(null);
    toggleModal();
  };

  const handleEditUser = (user) => {
    setEditUser(user);
    toggleModal();
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        // API call would go here
        setUsers(prev => prev.filter(u => u.id !== userId));
      } catch (err) {
        setError('Failed to delete user');
        console.error(err);
      }
    }
  };

  const handleSaveUser = async (userData) => {
    try {
      if (userData.id) {
        // Update existing user
        setUsers(prev => 
          prev.map(u => u.id === userData.id ? { ...u, ...userData } : u)
        );
      } else {
        // Add new user
        const newUser = {
          ...userData,
          id: Math.max(...users.map(u => u.id), 0) + 1,
          createdDate: new Date().toISOString()
        };
        setUsers(prev => [...prev, newUser]);
      }
    } catch (err) {
      setError('Failed to save user');
      console.error(err);
      throw err;
    }
  };

  const resetFilters = () => {
    setFilterRole('All');
    setFilterStatus('All');
    setSearchTerm('');
  };

  return (
    <Container fluid className="py-4 ">
      <Row className="mb-4">
        <Col>
          <h2 className="mb-0 d-flex align-items-center">
            <FaUsers className="me-3 text-primary" />
            User Management
          </h2>
          <p className="text-muted">Manage back-office users and permissions</p>
        </Col>
        <Col className="text-end">
          <Button color="primary btn-solid" onClick={handleAddUser}>
            <FaUserPlus className="me-2" />
            Add User
          </Button>
        </Col>
      </Row>

      {error && (
        <Alert color="danger" className="mb-4" toggle={() => setError(null)}>
          {error}
        </Alert>
      )}

      <Nav tabs className="mb-4" style={{cursor:"pointer"}}>
        <NavItem>
          <NavLink
            className={classnames({ active: activeTab === 'users' })}
            onClick={() => setActiveTab('users')}
          >
            <FaUsers className="me-2" />
            Users
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink
            className={classnames({ active: activeTab === 'activity' })}
            onClick={() => setActiveTab('activity')}
          >
            <FaHistory className="me-2" />
            Activity Logs
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink
            className={classnames({ active: activeTab === 'login' })}
            onClick={() => setActiveTab('login')}
          >
            <FaSignInAlt className="me-2" />
            Login History
          </NavLink>
        </NavItem>
      </Nav>

      <TabContent activeTab={activeTab}>
        <TabPane tabId="users">
          <Card>
            <CardHeader>
              <h5 className="mb-0">Manage Users</h5>
            </CardHeader>
            <CardBody>
              <FiltersAndSearch
                filterRole={filterRole}
                setFilterRole={setFilterRole}
                filterStatus={filterStatus}
                setFilterStatus={setFilterStatus}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                roles={roles}
                onResetFilters={resetFilters}
              />

              {loading.users ? (
                <div className="text-center p-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="mt-2">Loading users...</p>
                </div>
              ) : (
                <>
                  <UsersTable
                    users={filteredUsers.slice(
                      (currentPage - 1) * PAGE_SIZE,
                      currentPage * PAGE_SIZE
                    )}
                    onEdit={handleEditUser}
                    onDelete={handleDeleteUser}
                    currentPage={currentPage}
                    pageSize={PAGE_SIZE}
                  />

                  {filteredUsers.length > PAGE_SIZE && (
                    <PaginationControls
                      currentPage={currentPage}
                      totalPages={Math.ceil(filteredUsers.length / PAGE_SIZE)}
                      onPageChange={setCurrentPage}
                    />
                  )}

                  {/* <div className="mt-4">
                    <RolePermissionsSection/>
                  </div> */}
                </>
              )}
            </CardBody>
          </Card>
        </TabPane>

        <TabPane tabId="activity">
          <Card>
            <CardHeader>
              <h5 className="mb-0">Activity Logs</h5>
            </CardHeader>
            <CardBody>
              <ActivityLogs
                logs={dummyActivityLogs}
                currentPage={activityPage}
                pageSize={PAGE_SIZE}
                onPageChange={setActivityPage}
              />
            </CardBody>
          </Card>
        </TabPane>

        <TabPane tabId="login">
          <Card>
            <CardHeader>
              <h5 className="mb-0">Login History</h5>
            </CardHeader>
            <CardBody>
              <LoginHistory
                history={dummyLoginHistory}
                currentPage={loginPage}
                pageSize={PAGE_SIZE}
                onPageChange={setLoginPage}
              />
            </CardBody>
          </Card>
        </TabPane>
      </TabContent>

      <UserModal
        isOpen={modalOpen}
        toggle={toggleModal}
        onSave={handleSaveUser}
        initialData={editUser}
      />
    </Container>
  );
};

export default BackOfficeUserManagement;