import React, { useEffect, useMemo, useState } from 'react';
import {
    Offcanvas, OffcanvasHeader, OffcanvasBody,
    Button, ListGroup, ListGroupItem, Input
} from 'reactstrap';
import SmallProductCard from './SmallProductCard';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { initializeDeviceId } from '@/utilities/DeviceId';
import { GetAllCartApiCall } from '../../store/actions/CartActions/GetCartDetailsActions';
import CartLoading from '../skeletons/CartLoading';

const CartSidebar = ({ toggle }) => {
    const navigate = useRouter()
    const Dispatch = useDispatch()
    const { CartData: CartAllData, CartDataLoading, CardError } = useSelector(state => state?.AllCartDetails)
    const [CartAllInfo, setCartAllInfo] = useState({})
    const [CardItemes, setCartItems] = useState([])

    useEffect(() => {
        Dispatch(GetAllCartApiCall({
            device_id: initializeDeviceId()
        }))
    }, [])
    useEffect(() => {
        if (CartAllData) {
            setCartAllInfo(CartAllData)
            let sortedArray = [...CartAllData?.items].reverse();
            setCartItems(sortedArray)
        }
    }, [CartAllData])

    let totalPrice = useMemo(() => {
        return Math.ceil(
            CartAllData?.items?.reduce((acc, curr) => {
                return acc + (curr?.quantity * curr?.product_data?.sale_price);
            }, 0)
        );
    }, [CartAllData])
    return (
        <Offcanvas isOpen={true} toggle={toggle} direction="end">
            <OffcanvasHeader className='fw-bolder border-bottom' toggle={toggle}>My Cart ({CartAllInfo?.items?.length})</OffcanvasHeader>
            {
                CartDataLoading ? <CartLoading /> : <OffcanvasBody className=''>
                    <ListGroupItem className='overflow-y-auto overflow-x-hidden bg-white  overflow-y-scroll' style={{ height: "70vh" }}>
                        {
                            CardItemes.map((ele) => {
                                return (
                                    <SmallProductCard
                                        data={ele?.product_data}
                                        quantity={ele?.quantity}
                                    />
                                )
                            })
                        }
                    </ListGroupItem>
                    <div className="mt-2 border-top">
                        <div className="d-flex justify-content-between mb-2">
                            <strong className='h4 fw-bold'>Sub Total:</strong>
                            <span className='h4 fw-bold text-danger'>₹{totalPrice}</span>
                        </div>

                        <div className="d-flex gap-2 ">
                            <Button color="danger" className='w-100' outline onClick={() => {
                                navigate.push("/cart")
                            }}>View Cart</Button>
                        </div>
                    </div>
                </OffcanvasBody>
            }

        </Offcanvas>
    );
};

export default CartSidebar;