"use client"
import React, { useState, useMemo, useEffect } from 'react';
import {
    Container, Row, Col,
    Table, Input, Button, Form, FormGroup, Label,
    Badge, Dropdown, DropdownToggle, DropdownMenu, DropdownItem,
    Modal, ModalHeader, ModalBody, ModalFooter,
    Spinner
} from 'reactstrap';
import OrderTable from '../../../../components/AdminOrder/OrderTable';
import { usePostApiCall } from '@/hooks/usePostApi';
import { ADMIN_GET_OREDERS } from '@/constant';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import DateRangePicker from '../../../../components/DateRangePicker';
import TableSkeletonLoader from '../../../../components/skeletons/TableSkeletonLoader';

const AdminOrderManagementPage = () => {
    // State
    const [orders, setOrders] = useState([]);
    const [dateRange, setDateRange] = useState(() => {
        const today = new Date();
        const firstDayOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

        return {
            startDate: firstDayOfMonth,
            endDate: today,
        };
    });

    const handleDateRangeChange = ({ startDate, endDate }) => {
        setDateRange({ startDate, endDate });

    };

    const formatDate = (date) => {
        if (!date) {
            return null;
        }
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();

        return `${year}-${month}-${day}`;
    };
    //  defining the get admin orders api
    const { postData: GetAdminOrders, data: AdminOrders, loading: AdminOrederloading } = usePostApiCall(true)
    const { postData: GetAdminNextOrders, data, loading: AdminnextOrederloading } = usePostApiCall(true)


    const [pagecount, setPageCount] = useState(1)
    const handleLoadMore = async () => {

        if (AdminOrders?.next) {
            setPageCount(pagecount + 1)
            let datas = await GetAdminNextOrders(AdminOrders?.next, {
                "status": "placed",
                "start_date": formatDate(dateRange?.startDate),
                "end_date": formatDate(dateRange?.endDate),
                "page": pagecount + 1,
                "query": ""
            })
            if (datas) {
                setOrders([...orders, ...datas?.results])
            }
        }

    }
    useEffect(() => {
        //  calling the get admin orders api
        GetAdminOrders(ADMIN_GET_OREDERS, {
            "status": "processing",
            "start_date": formatDate(dateRange?.startDate),
            "end_date": formatDate(dateRange?.endDate),
            "page": 1,
            "query": ""
        });

    }, [])

    const CheckOnClick = () => {
        GetAdminOrders(ADMIN_GET_OREDERS, {
            "status": "processing",
            "start_date": formatDate(dateRange?.startDate),
            "end_date": formatDate(dateRange?.endDate),
            "page": 1,
            "query": ""
        });
    }

    useEffect(() => {
        if (AdminOrders) {
            setOrders(AdminOrders?.results)
        }

    }, [AdminOrders])



    return (
        <Container
            fluid className="py-4 border-0">
            <div className="d-flex justify-content-between container-fluid">
                <div>
                    <h3 className="mb-0">Processing Orders</h3>
                    <p className="pb-0 pt-0 mb-0 mt-0">View and manage all of your past orders</p>
                </div>
                <div className='d-flex align-items-center'>
                    <DateRangePicker
                        onDateRangeChange={handleDateRangeChange}
                        startdate={dateRange?.startDate}
                        enddate={dateRange?.endDate} />
                    <Button className='rounded bg-primary mt-4 d-flex justify-content-center align-items-center' onClick={CheckOnClick} style={{ height: "40px" }}>{
                        AdminOrederloading ? <Spinner>...loading</Spinner> : "Check"
                    }</Button>
                </div>
            </div>
            {/* coupon  table */}
            {
                AdminOrederloading ? <TableSkeletonLoader /> : <OrderTable orders={orders} handleLoadMore={handleLoadMore} loadingMore={AdminnextOrederloading} totalCount={AdminOrders?.count} />
            }

            {/* Popups */}
            {/* {ReturnComponent(SelectedTitle)} */}
        </Container>
    );
};

export default AdminOrderManagementPage;


