"use client";
import { useEffect, useMemo, useState } from 'react';
import { Row, Col, Alert } from 'reactstrap';
import AddressList from '../../../components/Profile/AddressList';
import OrderSuccess from '../../../components/checkout/OrderSuccess';
import OrderSummery from '../../../components/Cart/OrderSummery';
import { useDispatch, useSelector } from 'react-redux';
import OrderSummarySkeleton from '../../../components/skeletons/OrderSummarySkeleton';
import { GetAllCartSummeryApiCall } from '../../../store/actions/CartActions/CartSummeryActions';
import { initializeDeviceId } from '@/utilities/DeviceId';
import DeliveryAddressScreen from '../../../components/Addresses/DeliveryAddressScreen';
import { FaCircleCheck } from 'react-icons/fa6';
import StatusAlert from '../../../components/StatusAlert';
import { useCustomPostApi } from '@/hooks/CustomerHooks/useCustomPostApi';
import { APPLY_COUPON_CODE, PAYMENT_VERIFICATION, SAVE_CUSTOMER_ORDER } from '@/constant';
import useRazorPay from '@/hooks/UserRazorPay';
import useToaster from '@/hooks/useToaster';
import Loader from '../../../components/Loader';
import { useRouter } from 'next/navigation';
import { OrderSuccessAction } from '../../../store/actions/OrderSuccessAction';
import PaymentErrorModal from '../../../components/PaymentErrorModal';


const CheckoutSummaryPage = () => {
    // title for showing the popups
    const [SelectedTitle, setSelectedTitle] = useState("")
    const { error: WarningToaster } = useToaster()

    // payment error message
    const [PaymentErrorMessage, setPaymentErrorMessage] = useState("")
    const Dispatch = useDispatch()
    const [SelectedAddress, setSelectedAddress] = useState(null)
    const { SuccessData } = useSelector((state) => state.SuccessOrderData)
    const Navigate = useRouter()
    const { error: ErrorMessage } = useToaster()
    const { initiatePayment, isLoading: razorpayLoading } = useRazorPay();
    const { cartData: CardDataSummery, cardDataLoading: summeryLoading } = useSelector(
        state => state?.CartSummery
    );
    // defining the save order api
    const { postData: SaveOrderFunc, loading: SaveOrderLoading } = useCustomPostApi(true)
    const dispatch = useDispatch()
    const [CartSummery, setCartSummery] = useState({});
    const [couponCodeStatus, setCouponCodeStatus] = useState({ status: "", message: "", discountAmount: 0, Coupon: "" })
    const [orderSuccess, setOrderSuccess] = useState(false);
    const [IsCouponApplied, setIsCouponApplied] = useState(false)


    const Components = [
        { title: "Payment_Error", Component: <PaymentErrorModal ErrorMessage={PaymentErrorMessage} /> }
    ]

    const ReturnComponent = (title) => {
        let comp = Components.find((ele) => ele?.title === title)
        if (comp) {
            return comp.Component
        }
        return <></>
    }

    // defining the apply coupon code api
    const { postData: ApplyCouponCodeApi, loading: ApplyCouponCodeLoading, data: ApplyCouponcodeData } = useCustomPostApi(true)


    //  defining the verify order api
    const { postData: VerifyOrder, loading: VerifyOrderLoading, error: VerifyOrderError } = useCustomPostApi(true)
    useEffect(() => {
        const deviceId = initializeDeviceId();
        dispatch(GetAllCartSummeryApiCall({ device_id: deviceId }));

    }, [])

    useEffect(() => {
        setCartSummery(CardDataSummery);
        // checking if card summery is cart items are empty then navigate to cart page
        if (!CardDataSummery?.items || CardDataSummery?.items?.length === 0) {
            Navigate.push("/cart")
        }
    }, [CardDataSummery]);


    // On Coupon Code cancel 
    const RemoveCouponCode = () => {
        setCouponCodeStatus({ status: "", message: "" })
        setCartSummery(CardDataSummery);
        setIsCouponApplied(false)
        return true
    }

    const onApplyCouponCode = async (CouponCode) => {
        let payload = {
            code: CouponCode,
            cart_amount: CardDataSummery?.total,
            cart_items: CardDataSummery?.items.map((ele) => {
                return {
                    product_id: ele?.product_id,
                    quantity: ele?.quantity
                }
            })
        }

        let applyCouponCode = await ApplyCouponCodeApi(APPLY_COUPON_CODE, payload)
        if (applyCouponCode) {
            const {
                code,
                discount,
                discount_type,
                discount_value,
                max_discount,
                max_discount_note,
                valid
            } = applyCouponCode;

            if (!valid) {
                setCouponCodeStatus({
                    ...couponCodeStatus,
                    status: "error",
                    message: applyCouponCode?.reason || "Invalid coupon code",
                    Coupon: code
                });
                return;
            }

            let total = CardDataSummery?.total || 0;
            let discountAmount = 0;
            let savingsMessage = "";

            if (discount_type === "percentage") {
                discountAmount = (discount_value / 100) * total;
                savingsMessage = `You saved ₹${discountAmount.toFixed(2)} (${discount_value}% off)`;
            } else if (discount_type === "fixed") {
                discountAmount = discount_value;
                savingsMessage = `You saved ₹${discountAmount.toFixed(2)}`;
            }

            // Apply maximum discount limit if it exists
            if (max_discount && discountAmount > max_discount) {
                setIsCouponApplied(true)
                savingsMessage = `You saved ₹${max_discount.toFixed(2)} (maximum discount applied)`;
                discountAmount = max_discount;
                setCouponCodeStatus({
                    ...couponCodeStatus,
                    status: "success",
                    message: max_discount_note ? `${max_discount_note}. ${savingsMessage}`
                        : savingsMessage,
                    discountAmount: discountAmount,
                    Coupon: code
                });
            } else {
                setCouponCodeStatus({
                    ...couponCodeStatus,
                    status: "success",
                    message: `Discount applied successfully. ${savingsMessage}`,
                    discountAmount: discountAmount,
                    Coupon: code
                });
            }

            setCartSummery({
                ...CartSummery,
                total: total - discountAmount,
            });
        }
    }

    const Addressess = (addresses) => {
        //  finding the selected default address
        const DefaultAddress = addresses?.find((ele) => ele?.is_default === true)
        setSelectedAddress(DefaultAddress)
    }

    // genarating the palyload for the SaveOrder
    const SaveOrderPayload = useMemo(() => {
        // let User_Id = JSON.parse(localStorage.getItem("customer_id"))
        // / calling the save order api
        let SaveOrderPayload = {
            "user_id": SelectedAddress?.id,
            "sub_total_amt": CardDataSummery?.subtotal ?? 0,
            "shipping_amt": CardDataSummery?.shipping ?? 0,
            "coupon_amt": IsCouponApplied ? ApplyCouponcodeData?.discount : 0,
            "total_amount": IsCouponApplied ? (CardDataSummery?.total) - ApplyCouponcodeData?.discount : CardDataSummery?.total,
            "coupon_code": IsCouponApplied ? ApplyCouponcodeData?.code : CardDataSummery?.coupon,
            "cart_items": CardDataSummery?.items ?? []
        }

        return SaveOrderPayload

    }, [CardDataSummery, ApplyCouponcodeData, IsCouponApplied, SelectedAddress])

    // defining the success order function in that we are calling the verify  api
    const SuccessOrder = async (response, orderId) => {
        //   calling the verify order api
        const payload = {
            ...response,
            order_id: orderId
        }
        let isOrderVerified = await VerifyOrder(PAYMENT_VERIFICATION, payload)

        if (isOrderVerified?.status === "Success") {
            // navigate to order success page
            Dispatch(OrderSuccessAction(isOrderVerified))
            Navigate.push("/OrderSuccess")
        }
        else {
            setPaymentErrorMessage(isOrderVerified?.msg || "something went wrong")
            setSelectedTitle("Payment_Error")
        }
    }


    const handleOrderSuccess = async () => {

        if (!SelectedAddress) {
            WarningToaster("Please Select the Delivary Address")
            return
        }
        // setOrderSuccess(true);
        let Ordersaverd = await SaveOrderFunc(SAVE_CUSTOMER_ORDER, SaveOrderPayload)
        // after saving the order call the razorpay api and then call order success api
        if (Ordersaverd?.data) {
            // caling the razorpay sdk api
            initiatePayment({
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
                amount: parseInt(Ordersaverd?.data?.total_amount), // 500 INR (in paise)
                name: "Mesmerizing Silver",
                description: "Perchase order",
                order_id: Ordersaverd?.data?.razorpay_order_id, // Get this from your backend
                onSuccess: (response) => {
                    console.log("Payment success:", response);
                    // Verify payment on your backend and passing respose and order id
                    SuccessOrder(response, Ordersaverd?.data?.razorpay_order_id)
                },
                onError: (error) => {
                    console.error("Payment error1111:", error);

                    ErrorMessage(error?.description)
                },
                prefill: {
                    name: CardDataSummery?.customer?.name,
                    email: CardDataSummery?.customer?.email,
                    contact: CartSummery?.phone || "1234567890"
                },
                theme: {
                    color: "#F37254"
                }
            });

        }

    };
    return (
        <div className="my-3">
            {
                (SaveOrderLoading || VerifyOrderLoading)
                && <Loader message={SaveOrderLoading ? "Securing your order" : "Verifying payment"} />
            }
            {/* {orderSuccess ? (
                <OrderSuccess />
            ) : ( */}
            <div>
                <Row className='mt-2'>
                    <Col md={8}>
                        <div className="mt-n5"> {/* Better than inline style */}
                            {/* <AddressList /> */}
                            <DeliveryAddressScreen returnAddress={Addressess} />
                        </div>
                    </Col>

                    <Col md={4}>
                        {
                            summeryLoading ? (
                                <OrderSummarySkeleton />
                            ) :
                                <OrderSummery
                                    showCheckout={false}
                                    data={CartSummery}
                                    loading={summeryLoading}
                                    PayAmount={handleOrderSuccess}
                                    onApplyCouponCode={onApplyCouponCode}
                                    couponCodeStatus={couponCodeStatus}
                                    RemoveCouponCode={RemoveCouponCode}
                                    ApplyCouponCodeLoading={ApplyCouponCodeLoading}
                                />
                        }

                    </Col>
                </Row>
            </div>

            {/* )} */}
            {
                ReturnComponent()
            }

        </div>
    );
};

export default CheckoutSummaryPage;