import React from 'react';
import { Table } from 'reactstrap';

const BannerLoader = ({ rowCount = 5 }) => {
  return (
    <Table responsive bordered>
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
        {[...Array(rowCount)].map((_, index) => (
          <tr key={index}>
            <td>
              <div className="skeleton-loader skeleton-text" style={{ width: '80%' }}></div>
              <div className="skeleton-loader skeleton-text" style={{ width: '60%' }}></div>
            </td>
            <td>
              <div className="skeleton-loader skeleton-text" style={{ width: '30%' }}></div>
            </td>
            <td>
              <div className="skeleton-loader skeleton-text" style={{ width: '90%' }}></div>
            </td>
            <td>
              <div className="skeleton-loader skeleton-pill" style={{ width: '60px' }}></div>
            </td>
            <td>
              <div className="skeleton-loader skeleton-text" style={{ width: '80%' }}></div>
            </td>
            <td>
              <div className="d-flex gap-2">
                <div className="skeleton-loader skeleton-icon"></div>
                <div className="skeleton-loader skeleton-icon"></div>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
};

export default BannerLoader;