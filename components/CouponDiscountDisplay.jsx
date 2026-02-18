import { useState } from 'react';
import { IoInformationOutline } from 'react-icons/io5';
import { MdClear } from 'react-icons/md';
import { Tooltip } from 'reactstrap';

const CouponDiscountDisplay = ({ CouponCode, couponCodeStatus, onRemoveCoupon }) => {
    const [tooltipOpen, setTooltipOpen] = useState(false);
    const toggle = () => setTooltipOpen(!tooltipOpen);

    return (
        <div className="d-flex justify-content-between align-items-center mb-2  bg-light p-2 rounded">
            <div className="d-flex align-items-center">
                <span className="text-success fw-bold me-2" style={{ fontSize: '0.9rem' }}>
                    Coupon: ({CouponCode})
                </span>

                <IoInformationOutline
                    id="couponTooltip"
                    className="fas fa-info-circle text-muted mb-1"
                    style={{
                        cursor: 'pointer',
                        fontSize: '1rem',
                        transition: 'color 0.2s ease'
                    }}
                    onMouseEnter={toggle}
                    onMouseLeave={toggle}
                />
                <Tooltip
                    placement="top"
                    isOpen={tooltipOpen}
                    target="couponTooltip"
                    toggle={toggle}
                    delay={{ show: 300, hide: 0 }}
                    autohide={false}
                >
                    <div className="p-2">
                        <div className="fw-bold mb-1">Coupon Details</div>
                        <div>{couponCodeStatus?.message || 'Discount applied'}</div>
                        <div className="text-success mt-1">
                            You saved: ₹{couponCodeStatus?.discountAmount?.toFixed(2) || '0.00'}
                        </div>
                    </div>
                </Tooltip>
                <button
                    onClick={onRemoveCoupon}
                    className="border-0 bg-transparent"
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(220, 53, 69, 0.2)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(220, 53, 69, 0.1)'}
                >
                    <MdClear />
                </button>
            </div>

            <div className="d-flex align-items-center">
                <span className="text-success fw-bold " style={{ fontSize: '0.9rem' }}>
                    -₹{couponCodeStatus?.discountAmount?.toFixed(2) || '0.00'}
                </span>


            </div>
        </div>
    );
};

export default CouponDiscountDisplay;