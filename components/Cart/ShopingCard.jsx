import React, { memo, useCallback, useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { Badge, Button, ListGroupItem, Spinner } from 'reactstrap';
import Image from 'next/image';
import { BASE_URL } from '@/constant';
import { initializeDeviceId } from '@/utilities/DeviceId';
import defaultImg from "../../public/default.jpg"
import { FaRegTrashAlt } from 'react-icons/fa';
// Static values outside component
const PLACEHOLDER_IMAGE = "https://via.placeholder.com/100";
const DEFAULT_WEIGHT_UNIT = "gms";

const ShoppingCard = ({
    data,
    itemId,
    quantity,
    UpdateCart,
    onDelete,
    loading
}) => {
    // Destructure with minimal defaults
    const {
        name = "",
        slug = "",
        product_category = [],
        weight = "0",
        weight_unit = DEFAULT_WEIGHT_UNIT,
        in_stock = false,
        sale_price = 0,
        first_image = PLACEHOLDER_IMAGE,
        first_image_m = first_image,
        id: productId
    } = data || {};

    const [isUpdating, setIsUpdating] = useState(false);

    // Memoize all computed values
    const { mainCategory, subCategory } = useMemo(() => {
        const primaryCategory = product_category[0] || {};
        return {
            mainCategory: primaryCategory?.category?.name || "Uncategorized",
            subCategory: primaryCategory?.sub_category?.name || ""
        };
    }, [product_category]);


    const totalPrice = useMemo(() => (sale_price * quantity).toFixed(2), [sale_price, quantity]);

    // Throttled quantity handler
    const handleQuantityChange = useCallback(async (newQuantity) => {
        if (newQuantity < 1 || isUpdating) return;

        setIsUpdating(true);
        try {
            await UpdateCart({
                product_Id: productId,
                cart_item_id: itemId,
                quantity: newQuantity,
                device_id: initializeDeviceId() // No need to memoize
            });
        } catch (err) {
            console.error("UpdateCart failed:", err);
        } finally {
            setIsUpdating(false);
        }
    }, [productId, itemId, isUpdating, UpdateCart]);

    // Memoized button actions
    const increment = useCallback(() => handleQuantityChange(quantity + 1),
        [handleQuantityChange, quantity]);
    const decrement = useCallback(() => handleQuantityChange(quantity - 1),
        [handleQuantityChange, quantity]);

    return (
        <ListGroupItem className="p-3 h-auto border  mb-2 rounded">
            <div className="d-flex m-0 p-0">
                {/* Optimized Image Component */}
                <div className="flex-shrink-0 me-3" style={{
                    width: 100,
                    height: 100,
                    backgroundColor: '#f8f9fa',
                    borderRadius: '8px',
                    overflow: 'hidden'
                }}>
                    <img
                        src={first_image ? `${BASE_URL}/${first_image}` : defaultImg.src}
                        alt="name"
                        width={100}
                        height={100}
                        className="img-fluid h-100 w-100 object-fit-cover border rounded-3"
                        loading="lazy"
                        style={{ background: "#f0f0f0" }}
                    />
                </div>

                {/* Content */}
                <div className="flex-grow-1">
                    <div className="d-flex justify-content-between align-items-start">
                        <div>
                            <h5 className="product-title mb-0" style={{ minWidth: '200px' }}>
                                <Link
                                    href={`/product/${slug}`}
                                    className="text-decoration-none mt-0"
                                    legacyBehavior
                                    passHref
                                >
                                    <a
                                        className="d-block text-danger fw-bold  hover-underline"
                                        style={{
                                            color: 'inherit',
                                            lineHeight: '1',
                                            paddingBottom: '0',
                                            transition: 'all 0.2s ease',
                                        }}
                                        title={name} // Add tooltip for truncated text
                                        aria-label={`View ${name} product details`}
                                    >
                                        {name}
                                    </a>
                                </Link>
                            </h5>
                            {/* <small className="text-muted mt-0">
                                {mainCategory}{subCategory && ` • ${subCategory}`}
                            </small> */}
                        </div>
                        <Button
                            className="p-0 opacity-50 hover-opacity-100 bg-transparent border-0"
                            onClick={() => onDelete(itemId)}
                            disabled={isUpdating}
                            aria-label={`Remove ${name} from cart`}
                        >
                            <FaRegTrashAlt className='text-danger fw-bolder' />
                        </Button>
                    </div>

                    <div className="d-flex justify-content-between align-items-center">
                        <div className="text-end d-flex">
                            <div className="fw-bold me-2">Price</div>
                            <div className="fw-bold h6 text-black mb-0 d-flex align-items-center">
                                <span className="me-1">₹</span>
                                <span>{totalPrice}</span>
                            </div>

                        </div>
                        <Badge
                            color=""
                            className={`border ${in_stock ? 'text-success' : 'text-danger'}`}
                            pill
                            style={{ height: "24px" }}
                        >
                            {in_stock ? 'In Stock' : 'Out of Stock'}
                        </Badge>
                    </div>

                    <div className="d-flex justify-content-between align-items-center mt-2">
                        {loading ? (
                            <Spinner size="sm" color="secondary" />
                        ) : (
                            <div className="d-flex align-items-center">
                                <Button
                                    size='sm'
                                    color='light'
                                    className="border text-dark rounded-circle"
                                    style={{ width: '30px', height: '30px' }}
                                    disabled={isUpdating || quantity <= 1}
                                    onClick={decrement}
                                    aria-label="Decrease quantity"
                                >
                                    -
                                </Button>
                                <div style={{ width: '30px', textAlign: 'center' }}>
                                    <span className="fw-medium">{quantity}</span>
                                </div>
                                <Button
                                    size='sm'
                                    color='light'
                                    className="border text-dark rounded-circle"
                                    style={{ width: '30px', height: '30px' }}
                                    disabled={isUpdating}
                                    onClick={increment}
                                    aria-label="Increase quantity"
                                >
                                    +
                                </Button>
                            </div>
                        )}
                        {/* <span className="text-muted">
                            Weight: <span className="fw-medium text-dark">{weight} {weight_unit}</span>
                        </span> */}
                    </div>
                </div>
            </div>

        </ListGroupItem>
    );
};


// Strict props comparison
const areEqual = (prev, next) =>
    prev.itemId === next.itemId &&
    prev.quantity === next.quantity &&
    prev.loading === next.loading &&
    prev.data?.id === next.data?.id &&
    prev.UpdateCart === next.UpdateCart &&
    prev.onDelete === next.onDelete;

export default memo(ShoppingCard, areEqual);