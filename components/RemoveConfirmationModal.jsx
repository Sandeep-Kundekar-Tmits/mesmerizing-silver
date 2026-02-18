import React from 'react';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Spinner } from 'reactstrap';

const RemoveConfirmationModal = ({ toggle, DeleteConfirm, loading }) => {
    return (
        <Modal isOpen={true} centered toggle={toggle} className='remove-confirmation-modal'>
            <ModalHeader className='border-0 pb-0' toggle={toggle}>
                <h4 className='fw-bold text-danger'>Confirm Removal</h4>
            </ModalHeader>
            <ModalBody className='px-4'>
                <div className='d-flex align-items-start'>
                    <div className='me-3 mt-1 text-danger'>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M12 9V14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M12 17H12.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>
                    <div>
                        {/* <p className='mb-1 fw-semibold'>This action cannot be undone</p> */}
                        <p className='text-muted'>Are you sure you want to remove this item?</p>
                    </div>
                </div>
            </ModalBody>
            <ModalFooter className='border-0 pt-0'>
                <Button 
                    color="light" 
                    className='rounded-2 px-4'
                    onClick={toggle}
                    disabled={loading}
                >
                    Cancel
                </Button>
                <Button 
                    color="danger" 
                    className='rounded-2 px-4 d-flex align-items-center' 
                    onClick={DeleteConfirm}
                    disabled={loading}
                >
                    {loading ? (
                        <>
                            <Spinner size="sm" className='me-2' />
                            Removing...
                        </>
                    ) : "Remove"}
                </Button>
            </ModalFooter>
        </Modal>
    );
};

export default RemoveConfirmationModal;

// Add this CSS to your stylesheet
/*
.remove-confirmation-modal {
    max-width: 420px;
    border-radius: 12px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.remove-confirmation-modal .modal-content {
    border: none;
    border-radius: 12px;
}

.remove-confirmation-modal .btn-danger {
    background-color: #dc3545;
    border-color: #dc3545;
    transition: all 0.2s ease;
}

.remove-confirmation-modal .btn-danger:hover {
    background-color: #bb2d3b;
    border-color: #b02a37;
}
*/