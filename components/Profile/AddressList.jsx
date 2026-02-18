import React, { useEffect, useState } from 'react';
import { Row, Col, Button } from 'reactstrap';
import AddressCard from './AddressCard';
import AddAddressModal from './AddAddressModal';
import { useCustomGetApi } from '@/hooks/CustomerHooks/useCustomGetApi';
import { HiOutlineLocationMarker } from 'react-icons/hi';
import { ADD_NEW_ADDRESSES, DEACTIVATE_ADDRESS, GET_ALL_CUSTOMER_ADDRESSES, UPDATE_ADDRESS } from '@/constant';
import { FiAlertTriangle, FiPlus } from 'react-icons/fi';
import { useCustomPostApi } from '@/hooks/CustomerHooks/useCustomPostApi';
import RemoveConfirmationModal from '../RemoveConfirmationModal';
import { useCustomDeleteApi } from '@/hooks/CustomerHooks/useCustomDeleteApi';
import useToaster from '@/hooks/useToaster';

const AddressList = () => {
  const [selectedTitle, setSelectedTitle] = useState("")
  const [SelectId, setSelectedId] = useState(null)
  const { success } = useToaster()
  const Toggle = () => setSelectedTitle("")
  //  Defining the get addresses api
  const { getData: GetAddressList, data: AllAddressess, loading: AddressLoading, error } = useCustomGetApi(true)

  //  defining the add new Address Api
  const { postData: AddNewAddressFun, data: addedAddressess, loading: AddededAddressLoading } = useCustomPostApi(true, "New Address Added Succesfully", Toggle)

  // defining the update addresses api
  const { postData: UpdateAddress, data: updatedAddress, loading: UpdatedAddressLoading } = useCustomPostApi(true, "Address Updated successfully", Toggle)

  // deactive (delete the address)
  const { getData: DeleteAddress, loading: DeleteAddressLoading } = useCustomGetApi(true)
  useEffect(() => {
    // calling get all addressess
    GetAddressList(GET_ALL_CUSTOMER_ADDRESSES)
  }, [])
  const [addresses, setAddresses] = useState([]);

  // getting all addressess
  useEffect(() => {
    if (AllAddressess) {
      setAddresses(AllAddressess)
    }
  }, [AllAddressess])

  // add new Address
  const SubmitNewAddress = async (address) => {
    let isNewAddressAdded = await AddNewAddressFun(ADD_NEW_ADDRESSES, address)
    if (isNewAddressAdded?.data) {
      // calling the get addresses list api
      GetAddressList(GET_ALL_CUSTOMER_ADDRESSES)
    }
  }


  // set default  address
  const SetdefaultAddress = async (id) => {
    //  finding address to set the default
    setSelectedId(id)
    let AddressToUpdate = addresses.find((address) => address.id === id)
    let updatedAddress = {
      ...AddressToUpdate,
      is_default: true
    }
    //  calling the api
    let isAddressupdated = await UpdateAddress(`${UPDATE_ADDRESS}${id}`, updatedAddress)
    if (isAddressupdated?.data) {
      setAddresses((arr) => (
        arr.map((ele) => {
          if (ele?.id === id) {
            return {
              ...isAddressupdated?.data
            }
          }
          else {
            return { ...ele, is_default: false }
          }
        })
      ))
    }
  }

  // on edit address

  const onEditAddress = (id) => {
    setSelectedId(id)
    setSelectedTitle("update_address")
  }


  // update address
  const UpdatePresentAddress = async (Address) => {
    let isUpdateAddress = await UpdateAddress(`${UPDATE_ADDRESS}${SelectId}`, Address)
    if (isUpdateAddress?.data) {
      // calling the get addresses list api
      GetAddressList(GET_ALL_CUSTOMER_ADDRESSES)
    }
  }


  // onRemove address button click
  const OnRemoveAddress = (id) => {
    setSelectedTitle("delete_confirmation")
    setSelectedId(id)
  }


  //  onDelete confirmation
  const OnConfirmDelete = async () => {
    let isDeleted = await DeleteAddress(`${DEACTIVATE_ADDRESS}${SelectId}`)
    if (isDeleted) {
      success("Address Deleted Successfully")
      Toggle()
      // calling the get addresses list api
      GetAddressList(GET_ALL_CUSTOMER_ADDRESSES)
    }
  }

  const Components = [
    {
      title: "add_address",
      comp: <AddAddressModal
        toggle={Toggle}
        submitNewAddress={SubmitNewAddress}
        loading={AddededAddressLoading}
      />
    },
    {
      title: "update_address",
      comp: <AddAddressModal
        toggle={Toggle}
        isUpdate={true}
        DataToUpdate={addresses.find((ele) => ele?.id === SelectId)}
        loading={UpdatedAddressLoading}
        UpdatePresentAddress={UpdatePresentAddress} />
    },
    {
      title: "delete_confirmation",
      comp: <RemoveConfirmationModal
        toggle={Toggle}
        DeleteConfirm={OnConfirmDelete}
        loading={DeleteAddressLoading} />
    }
  ]


  const ReturnModal = (title) => {
    let Modal = Components.find(ele => ele.title === title)
    if (!Modal) {
      return <></>
    }
    return Modal.comp
  }

  return (
    <div className="pt-0 pb-4">
      <div className='d-flex justify-content-between align-items-center mb-4'>
        <h1 className='m-0 font-weight-bold fw-bolder' style={{fontSize:"18px"}}>Saved Addresses</h1>
        <Button
          style={{
            width: "190px",
            height: "38px",
            fontSize: "13px",
            boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
          }}
          className=' rounded btn-sm'
          color='danger'
          onClick={() => setSelectedTitle("add_address")}
        >
          Add New Address
        </Button>
      </div>

      {AddressLoading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading your addresses...</p>
        </div>
      ) : error ? (
        <div className="alert alert-danger text-center py-4">
          <FiAlertTriangle className="mb-2" size={24} />
          <h5>Error Loading Addresses</h5>
          <p className="mb-3">{error.message || "Failed to load addresses"}</p>
        </div>
      ) : addresses.length === 0 ? (
        <div className="text-center py-5 bg-light rounded-3">
          <HiOutlineLocationMarker className="text-muted" size={48} />
          <h5 className="my-3">No Saved Addresses</h5>
          <p className="text-muted mb-4">
            You haven't saved any addresses yet. Add one to get started!
          </p>
          <Button
            color="primary"
            className="rounded-pill px-4"
            onClick={() => setSelectedTitle("add_address")}
          >
            <FiPlus className="me-2" />
            Add Your First Address
          </Button>
        </div>
      ) : (
        <>
          <Row className="d-flex justify-content-start gap-3 ms-1">
            {addresses.map((address) => (
   
                <AddressCard
                  address={address}
                  onSetDefault={SetdefaultAddress}
                  loading={(UpdatedAddressLoading && (SelectId === address?.id))}
                  onEdit={onEditAddress}
                  onRemove={OnRemoveAddress}
                />
    
            ))}
          </Row>
          <div className="text-center mt-4">
            <Button
              color="outline-danger"
              className="rounded-pill"
              onClick={() => setSelectedTitle("add_address")}
            >
              <FiPlus className="me-1" />
              Add New Address
            </Button>
          </div>
        </>
      )}

      {/* Address Popups */}
      {ReturnModal(selectedTitle)}
    </div>
  );
};

export default AddressList;