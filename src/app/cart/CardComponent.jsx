"use client"
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import {
    Row,
    Col,
    Card,
    CardBody,
    CardTitle,
    CardText,
    Button,
} from 'reactstrap';
import OrderSummery from '../../../components/Cart/OrderSummery';
import ShopingCard from '../../../components/Cart/ShopingCard';
import { FiShoppingBag, FiArrowRight } from "react-icons/fi";
import { HiOutlineShoppingCart } from "react-icons/hi";
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { GetAllCartApiCall } from '../../../store/actions/CartActions/GetCartDetailsActions';
import { initializeDeviceId } from '@/utilities/DeviceId';
import CartLoading from '../../../components/skeletons/CartLoading';
import { GetAllCartSummeryApiCall } from '../../../store/actions/CartActions/CartSummeryActions';
import OrderSummarySkeleton from '../../../components/skeletons/OrderSummarySkeleton';
import { UpdateCartItemApiCall } from '../../../store/actions/CartActions/UpdateCartAction';
import debounce from 'lodash.debounce';
import RemoveConfirmationModal from '../../../components/RemoveConfirmationModal';
import { DeleteCartItemApiCall } from '../../../store/actions/CartActions/DeleteCartAction';
import { FixedSizeList as List } from 'react-window';
import AutoSizer from 'react-virtualized-auto-sizer';
const CardComponent = () => {
    const dispatch = useDispatch();
    const naviget = useRouter();
    const workerRef = useRef(null);
    // Initialize Web Worker
    useEffect(() => {

        workerRef.current = new Worker(new URL('../../../public/workers/cartWorker.js', import.meta.url));
        workerRef.current.onmessage = (event) => {
            // Then handle normal messages
            const { type, payload, startTime } = event.data;
            // Fix: Changed 'e.data.startTime' to 'startTime'

            switch (type) {
                case 'SUMMARY_RESULT':
                    setCartSummery(prev => ({
                        ...prev,
                        ...payload
                    }));
                    break;

                case 'UPDATED_ITEMS':
                    setCardDeatils(prev => ({
                        ...prev,
                        items: payload
                    }));
                    break;

                case 'FILTERED_ITEMS':
                    setCardDeatils(prev => ({
                        ...prev,
                        items: payload
                    }));
                    break;
            }
        };


        return () => {
            workerRef.current?.terminate();
        };
    }, []);

    // Simplified selectors without shallowEqual
    const { CartData: CardDataDeails, CartDataLoaing } = useSelector(
        (state) => state?.AllCartDetails
    );
    const { cartData: CardDataSummery, cardDataLoading: summeryLoading } = useSelector(
        state => state?.CartSummery
    );
    const { CartUpdateData, CartupdateDataLoading, CartupdateError } = useSelector((state) => state?.UpdateCart)

    // delete
    const { loading: DeleteCartLoading, error: DeleteCartErr, DeleteCartData } = useSelector(state => state?.DeleteCart)

    const [CartsDetails, setCardDeatils] = useState({});
    const [CartSummery, setCartSummery] = useState({});
    const [selecteId, setSelectedId] = useState(null)
    const [showDelete, setShowDelete] = useState(false)
    const [selectedDeleteId, setSelectDeleteId] = useState(null)
    // 
    const [SelectedProductId,setSelectedProductId]=useState(null)

    // Combined and optimized data fetching
    useEffect(() => {
        const fetchCartData = async () => {
            try {
                const deviceId = initializeDeviceId(); // Moved inside to avoid unnecessary variable
                // Execute both API calls in parallel to reduce waiting time
                await Promise.all([
                    dispatch(GetAllCartApiCall({ device_id: deviceId })),
                    dispatch(GetAllCartSummeryApiCall({ device_id: deviceId }))
                ]);
            } catch (error) {
                console.error('Failed to fetch cart data:', error);
                // Consider adding error handling logic here (e.g., showing a toast message)
            }
        };

        fetchCartData();
    }, []); // Empty dependency array means this runs once on mount

    // Memoized derived data
    const cartItems = useMemo(() => CartsDetails?.items || [], [CartsDetails]);
    const isEmptyCart = cartItems.length === 0;

    // Optimized cart updates with debouncing and worker
    const UpdateCart = useCallback(debounce((data) => {
        const { product_Id, cart_item_id, quantity, device_id } = data;
        setSelectedId(cart_item_id);
        // Add logging to confirm worker is active:
        dispatch(UpdateCartItemApiCall(
            {
                cart_item_id,
                quantity,
                device_id
            },
            () => {
                setSelectedId(null);

                if (workerRef.current) {
                    // Offload item update to worker
                    workerRef.current.postMessage({
                        type: 'UPDATE_CART_ITEMS',
                        payload: {
                            cartItems: CartsDetails.items,
                            updates: [{ id: cart_item_id, quantity }]
                        }
                    });

                    // Calculate summary in worker
                    workerRef.current.postMessage({
                        type: 'CALCULATE_CART_SUMMARY',
                        payload: {
                            items: CartSummery.items.map(item =>
                                item.product_id === product_Id
                                    ? { ...item, quantity, total: item.price * quantity }
                                    : item
                            ),
                            shipping: CartSummery.shipping
                        }
                    });
                } else {
                    console.log("fallback")
                }
            }
        ));
    }, 300, { trailing: true }), [dispatch, CartsDetails, CartSummery]);

    // Effect for initial data population
    useEffect(() => {
        if (CardDataDeails) {
            setCardDeatils(CardDataDeails);

            if (CardDataDeails.summary) {
                setCartSummery(CardDataDeails.summary);
            }
        }
    }, [CardDataDeails]);

    useEffect(() => {
        if (CardDataSummery && !CardDataDeails?.summary) {
            setCartSummery(CardDataSummery);
        }
    }, [CardDataSummery, CardDataDeails]);

    // Cleanup debounce on unmount
    useEffect(() => {
        return () => {
            UpdateCart.cancel();
        };
    }, [UpdateCart]);

    // delete cart
    const OnDeleteToggle = (id, prouductId) => {
        setSelectedProductId(prouductId)
        setSelectDeleteId(id)
        setShowDelete(true)
    }

    const handleDeleteItem = (itemId) => {
        if (workerRef.current) {
            workerRef.current.postMessage({
                type: 'FILTER_DELETED_ITEM',
                payload: {
                    allItems: CartsDetails.items,
                    deletedId: itemId
                }
            });

            workerRef.current.postMessage({
                type: 'CALCULATE_CART_SUMMARY',
                payload: {
                    items: CartSummery.items.filter(item => {
                        const cartItem = CartsDetails.items.find(ci => ci.product_data.id === item.product_id);
                        return cartItem?.id !== itemId;
                    }),
                    shipping: CartSummery.shipping
                }
            });
        }
    };

    const DeleteConfirm = () => {
        dispatch(DeleteCartItemApiCall(
            {
                "cart_item_id": selectedDeleteId,
                "device_id": initializeDeviceId(),
                "productId":SelectedProductId
            },
            () => {
                handleDeleteItem(selectedDeleteId)
                setShowDelete(false)
            }
        ))
    }

    return (
        <div className="py-3 position-relative h-auto">
            {/* <style>{scrollbarStyles}</style> */}
            {isEmptyCart ? (
                <Card className="text-center border-0 p-4">
                    <CardBody className="py-4">
                        <div className="mb-4">
                            <div className="icon-wrapper bg-light-danger d-inline-flex p-3 rounded-circle mb-1">
                                <HiOutlineShoppingCart
                                    size={70}
                                    className="text-danger"
                                    style={{ strokeWidth: "1.5" }}
                                />
                            </div>
                            <CardTitle tag="h3" className='fw-bold text-dark mb-2'>
                                Your Shopping Cart is Empty
                            </CardTitle>
                            <CardText className="text-muted mb-4">
                                Looks like you haven't added anything to your cart yet
                            </CardText>
                        </div>

                        <Button
                            className="mt-2 btn-solid px-4 py-2 rounded-pill fw-bold d-flex align-items-center mx-auto"
                            onClick={() => naviget.push("/")}
                        >
                            <FiShoppingBag className="me-2" size={18} />
                            Start Shopping
                            <FiArrowRight className="ms-2" size={16} />
                        </Button>
                    </CardBody>
                </Card>
            ) : (
                <Row className="justify-content-center">
                    <Col md="7" lg="8" className="mb-4 border-0">
                        {CartDataLoaing ? (
                            <CartLoading />
                        ) : (
                            <div className="mt-0 " style={{ height: '500px' }}>
                                <List
                                    height={500}
                                    itemCount={cartItems.length}
                                    itemSize={150}
                                    width="100%"
                                >
                                    {({ index, style }) => {
                                        const data = cartItems[index];
                                        const isCart = data?.id === selecteId;
                                        return (
                                            <div style={style}>
                                                <ShopingCard
                                                    quantity={data?.quantity}
                                                    key={`${data?.id}-${data?.quantity}`}
                                                    data={data?.product_data}
                                                    itemId={data?.id}
                                                    UpdateCart={UpdateCart}
                                                    loading={isCart && CartupdateDataLoading}
                                                    onDelete={(id,) => {
                                                        OnDeleteToggle(id, data?.product_data?.id)
                                                    }}
                                                />
                                            </div>
                                        );
                                    }}
                                </List>
                            </div>
                        )}
                    </Col>

                    <Col md="5" lg="4" className='position-relative'>
                        {summeryLoading ? (
                            <OrderSummarySkeleton />
                        ) : (
                            <OrderSummery
                                data={CartSummery}
                                ProceedToCheckout={() => naviget.push("/checkout")}
                                loading={summeryLoading}
                            />
                        )}
                    </Col>
                </Row>
            )}
            {
                showDelete && <RemoveConfirmationModal
                    toggle={() => setShowDelete(!showDelete)}
                    DeleteConfirm={DeleteConfirm}
                    loading={DeleteCartLoading}
                />
            }
        </div>
    );
};



export default React.memo(CardComponent);