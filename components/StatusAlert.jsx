import React from 'react';
import { FaCircleCheck, FaCircleExclamation, FaTag, FaCopy } from 'react-icons/fa6';

const StatusAlert = ({ type, message, onClose, coupon, couponTitle }) => {
  const config = {
    success: {
      icon: <FaCircleCheck />,
      bgColor: 'rgba(25, 135, 84, 0.08)',
      borderColor: '#198754',
      iconColor: '#198754',
      shadowColor: 'rgba(25, 135, 84, 0.15)',
      couponBg: 'linear-gradient(135deg, rgba(25, 135, 84, 0.1) 0%, rgba(25, 135, 84, 0.2) 100%)',
      couponBorder: '1px dashed #198754',
      titleColor: '#0f5132'
    },
    error: {
      icon: <FaCircleExclamation />,
      bgColor: 'rgba(220, 53, 69, 0.08)',
      borderColor: '#dc3545',
      iconColor: '#dc3545',
      shadowColor: 'rgba(220, 53, 69, 0.15)',
      couponBg: 'linear-gradient(135deg, rgba(220, 53, 69, 0.1) 0%, rgba(220, 53, 69, 0.2) 100%)',
      couponBorder: '1px dashed #dc3545',
      titleColor: '#842029'
    },
    info: {
      icon: <FaTag />,
      bgColor: 'rgba(13, 110, 253, 0.08)',
      borderColor: '#0d6efd',
      iconColor: '#0d6efd',
      shadowColor: 'rgba(13, 110, 253, 0.15)',
      couponBg: 'linear-gradient(135deg, rgba(13, 110, 253, 0.1) 0%, rgba(13, 110, 253, 0.2) 100%)',
      couponBorder: '1px dashed #0d6efd',
      titleColor: '#084298'
    }
  };

  const currentConfig = config[type] || config.success;

  const copyCoupon = () => {
    if (coupon) {
      navigator.clipboard.writeText(coupon);
      // You could add a temporary notification that the code was copied
    }
  };

  return (
    <div className="status-alert-container" style={{ maxWidth: '420px' }}>
      <div 
        className="alert-content d-flex align-items-center py-3 px-3 rounded-3 position-relative overflow-hidden"
        style={{
          fontSize: '0.9375rem',
          backgroundColor: currentConfig.bgColor,
          borderLeft: `4px solid ${currentConfig.borderColor}`,
          boxShadow: `0 2px 12px ${currentConfig.shadowColor}`,
          animation: 'fadeIn 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
          backdropFilter: 'blur(4px)'
        }}
      >
        {/* Animated border effect */}
        <div className="position-absolute top-0 start-0 w-100 h-100" style={{
          background: `linear-gradient(90deg, ${currentConfig.borderColor}00 0%, ${currentConfig.borderColor}40 50%, ${currentConfig.borderColor}00 100%)`,
          opacity: 0.15,
          pointerEvents: 'none',
          animation: 'borderPulse 3s infinite'
        }} />
        
        <span className="me-3 flex-shrink-0 d-flex align-items-center justify-content-center" style={{
          width: "24px",
          height: "24px",
          color: currentConfig.iconColor,
          fontSize: '1.2em'
        }}>
          {currentConfig.icon}
        </span>
        
        <div className="flex-grow-1">
          {couponTitle && (
            <div className="fw-semibold mb-1" style={{ 
              color: currentConfig.titleColor,
              fontSize: '0.85em',
              letterSpacing: '0.5px'
            }}>
              {couponTitle}
            </div>
          )}
          <span className="d-block" style={{ lineHeight: 1.4 }}>{message}</span>
        </div>
        
        {onClose && (
          <button 
            className="btn-close ms-3 p-1 flex-shrink-0" 
            style={{ 
              fontSize: '0.7rem', 
              opacity: 0.5,
              transition: 'opacity 0.2s',
              alignSelf: 'flex-start'
            }}
            aria-label="Close"
            onClick={onClose}
          />
        )}
      </div>

      {coupon && (
        <div className="coupon-container position-relative mt-2 p-3 rounded-3" style={{
          background: currentConfig.couponBg,
          border: currentConfig.couponBorder,
          animation: 'fadeIn 0.4s 0.1s both cubic-bezier(0.16, 1, 0.3, 1)'
        }}>
          <div className="d-flex align-items-center justify-content-between">
            <div className="d-flex align-items-center">
              <FaTag className="me-2" style={{ 
                color: currentConfig.iconColor,
                opacity: 0.7
              }} />
              <code className="fw-bold" style={{ 
                fontSize: '1.1em',
                letterSpacing: '1px',
                color: currentConfig.borderColor
              }}>
                {coupon}
              </code>
            </div>
            <button 
              onClick={copyCoupon}
              className="copy-btn btn btn-sm p-2 rounded-2 d-flex align-items-center justify-content-center"
              style={{
                background: 'rgba(255,255,255,0.2)',
                border: `1px solid ${currentConfig.borderColor}`,
                color: currentConfig.borderColor,
                transition: 'all 0.2s',
                width: '32px',
                height: '32px'
              }}
              aria-label="Copy coupon code"
            >
              <FaCopy style={{ fontSize: '0.9em' }} />
            </button>
          </div>
        </div>
      )}

      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(-8px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          @keyframes borderPulse {
            0% { transform: translateX(-100%); }
            50% { transform: translateX(100%); }
            100% { transform: translateX(100%); }
          }
          
          .coupon-container {
            overflow: hidden;
          }
          
          .coupon-container::before {
            content: "";
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: repeating-linear-gradient(
              45deg,
              transparent,
              transparent 8px,
              ${currentConfig.borderColor} 8px,
              ${currentConfig.borderColor} 16px
            );
            opacity: 0.08;
            pointer-events: none;
          }
          
          .copy-btn:hover {
            transform: scale(1.05);
            background: rgba(255,255,255,0.3) !important;
          }
          
          .btn-close:hover {
            opacity: 1 !important;
          }
        `}
      </style>
    </div>
  );
};

export default StatusAlert;