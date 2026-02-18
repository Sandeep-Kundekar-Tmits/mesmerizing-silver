import { ADD_NEW_ADDRESSES, GET_ALL_CUSTOMER_ADDRESSES, UPDATE_ADDRESS } from '@/constant';
import { useCustomGetApi } from '@/hooks/CustomerHooks/useCustomGetApi';
import { useCustomPostApi } from '@/hooks/CustomerHooks/useCustomPostApi';
import React, { useEffect, useState } from 'react';
import { FaAngleDown, FaAngleUp } from 'react-icons/fa6';
import { FiPlus } from 'react-icons/fi';
import { Card, CardBody, Collapse, Button, Spinner } from 'reactstrap';
import { FaMapMarkerAlt } from "react-icons/fa";
import AddAddressModal from '../Profile/AddAddressModal';
import AddressLoadingSkeleton from '../skeletons/AddressLoadingSkeleton';

const DeliveryAddressScreen = ({ returnAddress }) => {
  const [isOpenViewAll, setIsOpenViewAll] = useState(false);
  const [isOpenChangeAddress, setIsOpenChangeAddress] = useState(false);

  const [isAddAddress, setIsAddAddress] = useState(false)
  const [selectedAddress, setSelectedAddress] = useState(null);
  //  Defining the get addresses api
  const { getData: GetAddressList, data: AllAddressess, loading: AddressLoading, error } = useCustomGetApi(true)
  // defining the update addresses api
  const { postData: UpdateAddress, data: updatedAddress, loading: UpdatedAddressLoading } = useCustomPostApi(true, "Address Updated successfully")
  //  defining the add new Address Api
  const { postData: AddNewAddressFun, data: addedAddressess, loading: AddededAddressLoading } = useCustomPostApi(true, "New Address Added Succesfully")
  useEffect(() => {
    // calling get all addressess
    GetAddressList(GET_ALL_CUSTOMER_ADDRESSES)
  }, [])
  const [addresses, setAddresses] = useState([]);

  // add new Address
  const SubmitNewAddress = async (address) => {
    let isNewAddressAdded = await AddNewAddressFun(ADD_NEW_ADDRESSES, address)
    if (isNewAddressAdded?.data) {
      // calling the get addresses list api
      setAddresses([...addresses, isNewAddressAdded?.data])
      GetAddressList(GET_ALL_CUSTOMER_ADDRESSES)
      setIsAddAddress(false)
    }
  }

  useEffect(() => {
    if (AllAddressess && AllAddressess.length > 0 && addresses.length === 0) {
      setAddresses(AllAddressess);

      const defaultAddress = AllAddressess.find((ele) => ele?.is_default);
      setSelectedAddress(defaultAddress);
    }
  }, [AllAddressess]);


  useEffect(() => {
    // callback for the parent component
    returnAddress(AllAddressess)


  }, [AllAddressess])



  const toggleAllAddress = () => {
    setIsOpenViewAll(!isOpenViewAll)
    setIsOpenChangeAddress(false)
  };
  const toggleChangeAddress = () => {
    setIsOpenChangeAddress(!isOpenChangeAddress)
    setIsOpenViewAll(false)
  };

  const handleAddressChange = async (id, address) => {
    let updatedAddress = {
      ...address,
      is_default: true
    }
    //  calling the api
    let isAddressupdated = await UpdateAddress(`${UPDATE_ADDRESS}${id}`, updatedAddress)

    if (isAddressupdated?.data) {
      // calling the get addresses list api
      GetAddressList(GET_ALL_CUSTOMER_ADDRESSES)
      setSelectedAddress(isAddressupdated?.data)
      setAddresses((prev) =>
        prev.map((ele) => {
          // Only change what really changed
          if (ele.id === id && !ele.is_default) {
            return { ...ele, is_default: true };
          }
          if (ele.id !== id && ele.is_default) {
            return { ...ele, is_default: false };
          }
          return ele; // return the same object (no re-creation)
        })
      );

    }
  };

  const renderAddressCard = (address, isShowUpdate = false) => (
    <div
      key={address.id}
      className={`p-2  border position-relative d-flex justify-content-between align-items-center  rounded ${selectedAddress?.id === address?.id ? 'border-danger bg-light' : ''}`}
      style={{ cursor: 'pointer' }}
    >
      <div className=''>
        <div className=" mb-1">
          <p className="me-2 pb-0 mb-0 mt-0 pt-0">{address.full_name}</p>
          <small className="text-muted">{address.phone_code}-{address.phone_number}</small>
          {address.alt_phone_number && (
            <small className="text-muted ms-2">| {address.alt_phone_code}-{address.alt_phone_number}</small>
          )}
        </div>
        <div className="d-flex flex-wrap mb-1">
          <small>{address.address}</small>
        </div>
        <div className="d-flex flex-wrap">
          <small className="me-2">{address.landmark && `${address.landmark}, `}</small>
          <small className="me-2">{address.city},</small>
          <small className="me-2">{address.state},</small>
          <small className="me-2">{address.pincode},</small>
          <small>{address.country === 1 ? 'India' : address.country}</small>
        </div>

      </div>
      {

        (address.id == updatedAddress?.data?.id && UpdatedAddressLoading) ? (
          <Spinner>
            Loading...
          </Spinner>
        ) :
          isShowUpdate && <div className='w-25 text-end position-absolute' style={{ top: "8px", right: "8px" }}>
            <input
              type="radio"
              checked={selectedAddress?.id === address?.id}
              onClick={() => handleAddressChange(address?.id, address)}
              className="align-middle"
            />
          </div>
      }
    </div>
  );

  if (AddressLoading) {
    return (
      <AddressLoadingSkeleton />
    )
  }
  return (
    <div className="container-fluid ">
      <div className="text-center mt-0 mb-2 d-flex justify-content-between flex-wrap gap-2 addressContainer">
        <h3
          className="mb-0 pb-0 fw-bolder text-dark addressHead"
          style={{
            fontSize: "1.25rem", // default ~20px
          }}
        >
          Delivery Address Details :
        </h3>

        <Button
          style={{
            minWidth: "140px",
            height: "38px",
            fontSize: "14px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          }}
          className="rounded btn-sm"
          color="danger"
          onClick={() => setIsAddAddress(true)}
        >
          Add New Address
        </Button>
      </div>

      {/* Selected Address Card */}
      {
        !selectedAddress ? <Card className="mb-4 text-center">
          <CardBody>
            <div className="py-1">
              <FaMapMarkerAlt size={48} className="text-muted mb-1" />
              <h5 className="text-muted">No delivery address available</h5>
              <p className="text-muted mb-1">
                You haven't added any delivery addresses yet.
              </p>
            </div>
          </CardBody>
        </Card> :
          <Card className="mb-0 pt-0 mt-2">
            <CardBody className='p-2'>
              <div className="d-flex justify-content-between align-items-start">
                <div className='p-0'>
                  <p className="mb-0 h5 text-dark">
                    <strong className='fw-bolder text-black'>Name:</strong> {selectedAddress?.full_name}
                  </p>
                  <p className="mb-0  text-dark">
                    <strong className='fw-bolder text-black '>Phone:</strong> {selectedAddress?.phone_code}-{selectedAddress?.phone_number}
                    {selectedAddress?.alt_phone_number && (
                      <span>, <strong className='fw-bold text-black'>Alt:</strong> {selectedAddress?.alt_phone_code}-{selectedAddress?.alt_phone_number}</span>
                    )}
                  </p>
                  <p className="mb-0  text-dark">
                    <strong className='fw-bolder text-black'>Address:</strong> {selectedAddress?.address}, {selectedAddress?.landmark && `${selectedAddress?.landmark}, `}{selectedAddress?.city}, {selectedAddress?.state} - {selectedAddress?.pincode}
                  </p>
                  <p className="mb-0  text-dark">
                    <strong className='fw-bolder text-black'>Country:</strong> {selectedAddress?.country === 1 ? 'India' : selectedAddress?.country}
                  </p>
                </div>
              </div>
            </CardBody>
          </Card>
      }


      {/* Action Buttons */}
      <div className='d-flex justify-content-between mb-0 mt-2'>
        {/* <Button
          onClick={toggleAllAddress}
          className="text-info p-0 d-flex bg-transparent border-0 align-items-center"
        >
          VIEW ALL ADDRESS
          <span className='ms-2'>{isOpenViewAll ? <FaAngleUp /> : <FaAngleDown />}</span>
        </Button> */}
        <Button
          onClick={toggleChangeAddress}
          className="text-danger p-0 bg-transparent border-0 d-flex align-items-center"
        >
          CHANGE DELIVERY ADDRESS
          <span className='ms-2'>{isOpenChangeAddress ? <FaAngleUp /> : <FaAngleDown />}</span>
        </Button>
      </div>

      {/* Change Address Collapse */}
      {
        (isOpenChangeAddress && !isOpenViewAll) &&
        < Collapse isOpen={isOpenChangeAddress} className='mt-0 p-0'>
          <Card className="mb-1 border-0">
            <CardBody className='p-1'>
              <h5 className="mb-1">Select Delivery Address</h5>
              <div className="row g-3">
                {addresses.map((address) => (
                  <div className="col-md-6">
                    {renderAddressCard(address, true)}
                  </div>
                ))}
              </div>

            </CardBody>
          </Card>
        </Collapse>
      }

      {/* View All Addresses Collapse */}
      {/* {
        (isOpenViewAll && !isOpenChangeAddress) &&
        <Collapse isOpen={isOpenViewAll} className='mt-0 p-0'>
          <Card className=" border-0">
            <CardBody className='p-2'>
              <h5 className="mb-1">All Saved Addresses</h5>
              <div className="row">
                {addresses.map((address, index) => (
                  <div className="col-md-6" key={address.id}>
                    {renderAddressCard(address, index)}
                  </div>
                ))}
              </div>
            </CardBody>
          </Card>
        </Collapse>
      } */}


      {
        isAddAddress &&
        <AddAddressModal
          toggle={() => setIsAddAddress(false)}
          submitNewAddress={SubmitNewAddress}
          loading={AddededAddressLoading}

        />
      }
      <style jsx>{`
    @media (max-width: 576px) {
    .addressContainer{
     display:"flex";
     justify-content:"start";
    }
      .addressHead {
        font-size: 1rem; /* smaller heading on mobile */
        text-align: center;
        width: 100%;
      }
      button {
        width: 100% !important;
      }
    }
  `}</style>
    </div >

  );
};

export default DeliveryAddressScreen;