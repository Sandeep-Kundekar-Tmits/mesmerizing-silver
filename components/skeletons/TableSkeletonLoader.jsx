import React from 'react';
import { Container, Table } from 'reactstrap';


const TableSkeletonLoader = () => {
  return (
    <Container className="my-4">
      <Table responsive>
        <thead>
          <tr>
            <th><div className="skeleton-loader skeleton-text" style={{ width: '60%' }}></div></th>
            <th><div className="skeleton-loader skeleton-text" style={{ width: '80%' }}></div></th>
            <th><div className="skeleton-loader skeleton-text" style={{ width: '70%' }}></div></th>
            <th><div className="skeleton-loader skeleton-text" style={{ width: '90%' }}></div></th>
            <th><div className="skeleton-loader skeleton-text" style={{ width: '50%' }}></div></th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 5 }).map((_, index) => (
            <tr key={index}>
              <td><div className="skeleton-loader skeleton-text" style={{ width: '40%' }}></div></td>
              <td><div className="skeleton-loader skeleton-text" style={{ width: '90%' }}></div></td>
              <td><div className="skeleton-loader skeleton-text" style={{ width: '70%' }}></div></td>
              <td><div className="skeleton-loader skeleton-text" style={{ width: '80%' }}></div></td>
              <td><div className="skeleton-loader skeleton-text" style={{ width: '60%' }}></div></td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default TableSkeletonLoader;