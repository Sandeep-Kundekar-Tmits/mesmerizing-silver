import React from 'react';
import { FaExclamationCircle } from 'react-icons/fa';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter } from 'reactstrap';

const PaymentErrorModal = ({toggle, ErrorMessage }) => {
  return (
    <Modal 
      isOpen={true} 
      toggle={toggle} 
      centered 
      size='md'
    >
      <ModalHeader 
        toggle={toggle} 
        className="bg-gradient-danger text-white border-bottom-0"
        close={
          <button className="close text-white" onClick={toggle}>
            &times;
          </button>
        }
      >
        <div className="d-flex align-items-center">
        <FaExclamationCircle className='me-2 mb-2 m-0 text-danger' style={{width:"18px",height:"18px"}}/>
          <span>Payment Issue</span>
        </div>
      </ModalHeader>
      
      <ModalBody className="py-2">
        <div className="text-center px-2">          
          <h5 className="text-danger font-weight-bold ">
            {ErrorMessage || 'Something went wrong with your payment'}
          </h5>
          
        </div>
      </ModalBody>
      
      <ModalFooter className="border-top-0 d-flex justify-content-between">
        <Button 
          
          onClick={toggle}
          className="bg-danger text-white rounded-3 shadow-lg border-0"
        >
          Close
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default PaymentErrorModal;