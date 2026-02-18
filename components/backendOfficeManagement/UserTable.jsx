import React from 'react';
import { Table, Badge, Button } from 'reactstrap';
import { FaRegUser } from "react-icons/fa";
import { CiEdit } from "react-icons/ci";
import { FaRegTrashAlt } from "react-icons/fa";

const UsersTable = ({ users, onEdit, onDelete, currentPage, pageSize }) => {
  const statusColor = {
    Active: 'success',
    Inactive: 'secondary',
  };

  return (
    <Table responsive hover bordered striped size="sm" className="mb-2">
      <thead className="table-light">
        <tr>
          <th>#</th>
          <th>Username</th>
          <th>Email</th>
          <th>Role</th>
          <th>Status</th>
          <th>Created Date</th>
          <th style={{ width: '140px' }}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.length === 0 ? (
          <tr>
            <td colSpan="7" className="text-center p-4 text-muted">
              <i className="fas fa-users-slash me-2"></i>
              No users found
            </td>
          </tr>
        ) : (
          users.map((user, index) => (
            <tr key={user.id}>
              <td>{(currentPage - 1) * pageSize + index + 1}</td>
              <td>
                <div className="d-flex align-items-center">
                  <div className="avatar-sm me-2">
                    <div className="avatar-title ">
                      <FaRegUser />
                    </div>
                  </div>
                  <div>
                    <h6 className="mb-0">{user.username}</h6>
                    {user.isSuperAdmin && (
                      <small className="text-muted">Super Admin</small>
                    )}
                  </div>
                </div>
              </td>
              <td>{user.email}</td>
              <td>
                <span className={`badge bg-${getRoleColor(user.role)}`}>
                  {user.role}
                </span>
              </td>
              <td>
                <Badge color={statusColor[user.status]} pill>
                  {user.status}
                </Badge>
              </td>
              <td>{new Date(user.createdDate).toLocaleDateString()}</td>
              <td>
                <Button
                  color="outline-primary"
                  size="sm"
                  className="me-2"
                  onClick={() => onEdit(user)}
                  disabled={user.isSuperAdmin}
                >
                  <CiEdit />
                </Button>
                <Button
                  color="outline-danger"
                  size="sm"
                  onClick={() => onDelete(user.id)}
                  disabled={user.isSuperAdmin}
                >
                  <FaRegTrashAlt />
                </Button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </Table>
  );
};

const getRoleColor = (role) => {
  switch (role) {
    case 'Admin': return 'primary';
    case 'Manager': return 'info';
    case 'Support': return 'warning';
    default: return 'secondary';
  }
};

export default UsersTable;