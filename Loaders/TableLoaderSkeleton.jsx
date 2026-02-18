import React from 'react';
import { Table } from 'reactstrap';

const PlaceholderTable = () => {
    return (
        <div className="container mt-5">
            <Table bordered>
                <thead className="bg-light">
                    <tr>
                        <th><div className="placeholder-glow">
                            <span className="placeholder col-12"></span>
                        </div></th>
                        <th><div className="placeholder-glow">
                            <span className="placeholder col-12"></span>
                        </div></th>
                        <th><div className="placeholder-glow">
                            <span className="placeholder col-12"></span>
                        </div></th>
                        <th><div className="placeholder-glow">
                            <span className="placeholder col-12"></span>
                        </div></th>
                    </tr>
                </thead>
                <tbody>
                    {Array.from({ length: 6 }, (_, index) => (
                        <tr key={index}>
                            <td className="align-middle">
                                <div className="placeholder-glow">
                                    <span className="placeholder col-12"></span>
                                </div>
                            </td>
                            <td className="align-middle">
                                <div className="placeholder-glow">
                                    <span className="placeholder col-12"></span>
                                </div>
                            </td>
                            <td className="align-middle">
                                <div className="placeholder-glow">
                                    <span className="placeholder col-12"></span>
                                </div>
                            </td>
                            <td className="align-middle">
                                <div className="placeholder-glow">
                                    <span className="placeholder col-12"></span>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Table>
        </div>
    );
};

export default PlaceholderTable;
