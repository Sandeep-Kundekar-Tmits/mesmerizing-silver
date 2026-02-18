import React from 'react';
import { Table, Badge } from 'reactstrap';
import PaginationControls from './PaginationControls';

const ActivityLogs = ({ logs, currentPage, pageSize, onPageChange }) => {
  const totalPages = Math.ceil(logs.length / pageSize);
  const paginatedLogs = logs.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const getActionColor = (action) => {
    if (action.includes('Added')) return 'success';
    if (action.includes('Edited')) return 'info';
    if (action.includes('Deleted')) return 'danger';
    return 'primary';
  };

  return (
    <div>
      <Table responsive bordered size="sm" hover className="mb-3">
        <thead>
          <tr>
            <th>#</th>
            <th>Action</th>
            <th>Timestamp</th>
            <th>Performed By</th>
          </tr>
        </thead>
        <tbody>
          {paginatedLogs.length === 0 ? (
            <tr>
              <td colSpan="4" className="text-center p-4 text-muted">
                <i className="fas fa-history me-2"></i>
                No activity logs available
              </td>
            </tr>
          ) : (
            paginatedLogs.map((log, index) => (
              <tr key={log.id}>
                <td>{(currentPage - 1) * pageSize + index + 1}</td>
                <td>
                  <Badge color={getActionColor(log.action)} className="me-2">
                    {log.action.split(' ')[0]}
                  </Badge>
                  {log.action.substring(log.action.indexOf(' ') + 1)}
                </td>
                <td>{new Date(log.timestamp).toLocaleString()}</td>
                <td>
                  <span className="badge bg-light text-dark border">
                    {log.performedBy}
                  </span>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </Table>
      
      {totalPages > 1 && (
        <PaginationControls
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
};

export default ActivityLogs;