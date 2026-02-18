import React from 'react';
import { Table, Badge } from 'reactstrap';
import PaginationControls from './PaginationControls';
import { BsWindows } from 'react-icons/bs';
import { AiOutlineApple } from "react-icons/ai";
import { CiMobile4 } from "react-icons/ci";
import { GrAndroid } from "react-icons/gr";
import { MdOutlineDesktopMac } from "react-icons/md"
const LoginHistory = ({ history, currentPage, pageSize, onPageChange }) => {
  const totalPages = Math.ceil(history.length / pageSize);
  const paginatedHistory = history.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const getDeviceIcon = (deviceInfo) => {
    if (deviceInfo.includes('Windows')) return <BsWindows />;
    if (deviceInfo.includes('MacOS')) return <AiOutlineApple />;
    if (deviceInfo.includes('iPhone') || deviceInfo.includes('iPad')) return <CiMobile4 />;
    if (deviceInfo.includes('Android')) return <GrAndroid />;
    return <MdOutlineDesktopMac />;
  };

  return (
    <div>
      <Table responsive bordered size="sm" hover className="mb-3">
        <thead>
          <tr>
            <th>#</th>
            <th>IP Address</th>
            <th>Device Info</th>
            <th>Login Time</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {paginatedHistory.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center p-4 text-muted">
                <i className="fas fa-sign-in-alt me-2"></i>
                No login history available
              </td>
            </tr>
          ) : (
            paginatedHistory.map((entry, index) => (
              <tr key={entry.id}>
                <td>{(currentPage - 1) * pageSize + index + 1}</td>
                <td>
                  <Badge color="info">{entry.ipAddress}</Badge>
                </td>
                <td className='d-flex align-content-center'>


                  {getDeviceIcon(entry.deviceInfo)}

                  <p style={{marginLeft:"8px"}}>  {entry.deviceInfo}</p>
                </td>
                <td>{new Date(entry.loginTime).toLocaleString()}</td>
                <td>
                  <Badge color={entry.success ? 'success' : 'danger'}>
                    {entry.success ? 'Success' : 'Failed'}
                  </Badge>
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

export default LoginHistory;