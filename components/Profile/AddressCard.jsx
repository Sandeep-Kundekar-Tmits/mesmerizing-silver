import React from 'react';
import { Card, CardBody, Spinner } from 'reactstrap';
import {
  FaEdit,
  FaTimes,
  FaMapMarkerAlt,
  FaPhone,
  FaHome,
  FaCheck
} from 'react-icons/fa';

const AddressCard = ({ address, onSetDefault, onRemove, onEdit, loading }) => {
  const addressTypeColors = {
    home: { bg: 'bg-info-light', icon: 'text-info' },
    work: { bg: 'bg-warning-light', icon: 'text-warning' },
  };

  const type = address.address_type?.toLowerCase() || 'home';
  const colors = addressTypeColors[type] || addressTypeColors.home;

  return (
    <Card className={`address-card  border ${address.is_default ? 'border-start border-end border-top border-bottom  border-danger border-2' : ''}`} style={{ width: '320px' }}>
      <CardBody className="p-3">
        <div className="d-flex justify-content-between align-items-start mb-2">
          <div className="d-flex align-items-center">
            <div className={`icon-square ${colors.bg} ${colors.icon} me-2`}>
              <FaHome size={16} />
            </div>
            <div>
              <h6 className="mb-0 fw-bold text-truncate" style={{ maxWidth: '180px' }}>{address.full_name}</h6>
              <span className={`badge ${colors.bg} ${colors.icon} py-1 px-2 small`}>
                {address.address_type}
              </span>
            </div>
          </div>

          <div className="d-flex">
            <button
              className="btn btn-sm btn-icon me-1"
              onClick={() => onEdit(address?.id)}
              title="Edit address"
            >
              <FaEdit className="text-muted" size={16} />
            </button>
            <button
              className="btn btn-sm btn-icon"
              onClick={() => onRemove(address.id)}
              title="Remove address"
            >
              <FaTimes className="text-danger" size={16} />
            </button>
          </div>
        </div>

        <div className="d-flex align-items-center mb-2">
          <div className={`icon-square ${colors.bg} ${colors.icon} me-2`}>
            <FaPhone size={12} />
          </div>
          <div>
            <p className="mb-0 small text-dark">{address.phone_code} {address.phone_number}</p>
            {address.alt_phone_number && (
              <p className="mb-0 small text-muted">Alt: {address.alt_phone_code} {address.alt_phone_number}</p>
            )}
          </div>
        </div>

        <div className={`address-details p-2 rounded mb-2 ${colors.bg}`}>
          <p className="mb-1 small text-dark text-truncate">{address.address}</p>
          {address.landmark && (
            <p className="mb-1 small text-muted d-flex align-items-center">
              <FaMapMarkerAlt className="me-1" size={9} />
              <span>Near {address.landmark}</span>
            </p>
          )}
          <p className="mb-0 small text-dark">
            {address.city}, {address.state}, {address.country_name} - {address.pincode}
          </p>
        </div>

        {/* <button
          className={`btn d-flex justify-content-center rounded align-content-center  btn-xs w-100 py-1 ${address.is_default ? 'btn-primary' : 'btn-outline-primary'}`}
          onClick={() => !address.is_default && onSetDefault(address.id)}
        >
          {address.is_default ? (
            <div className='d-flex justify-content-center align-content-center'>
              <FaCheck className="me-2 mt-1" size={15} /> <p className='text-white mb-0'>Default Address</p>
            </div>
          ) : (

            loading ? <Spinner>
              Loading...
            </Spinner> : "Set as Default"


          )}
        </button> */}
      </CardBody>
    </Card>
  );
};

const styles = `
  .address-card {
    transition: all 0.2s ease;
    border-radius: 8px !important;
    height: fit-content;
  }
  
  .address-card:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0,0,0,0.12);
  }
  
  .icon-square {
    width: 28px;
    height: 28px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }
  
  .btn-icon {
    width: 24px;
    height: 24px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    border: none;
    padding: 0;
  }
  
  .btn-icon:hover {
    background-color: rgba(0,0,0,0.05);
    border-radius: 4px;
  }
  
  .address-details {
    border-left: 2px solid;
    border-image: linear-gradient(to bottom, #6c5ce7, #00cec9) 1;
  }
  
.bg-info-light {
    background-color: rgba(0, 100, 255, 0.08) !important;
}

.bg-warning-light {
    background-color: rgba(255, 50, 50, 0.08) !important;
}
  
  .bg-success-light {
    background-color: rgba(0, 200, 83, 0.08) !important;
  }
  
  .text-info {
    color: #00b8ff !important;
  }
  
  .text-warning {
    color: #ff9f43 !important;
  }
  
  .text-success {
    color: #00c853 !important;
  }
  
  .btn-xs {
    padding: 0.15rem 0.5rem;
    font-size: 0.75rem;
    line-height: 1.2;
  }
`;

export default function EnhancedAddressCard(props) {
  return (
    <>
      <style>{styles}</style>
      <AddressCard {...props} />
    </>
  );
}