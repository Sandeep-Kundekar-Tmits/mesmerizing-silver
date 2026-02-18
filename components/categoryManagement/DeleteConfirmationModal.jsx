import React, { useState } from 'react';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Spinner } from 'reactstrap';

const DeleteConfirmationModal = ({ toggle, loading , categoryName, handleDelete}) => {


  return (
    <Modal
      isOpen={true}
      toggle={toggle}
      centered
      backdrop={false}
      className='p-4'
    >
      <div className='shadow p-3'>
        <ModalHeader toggle={toggle} className='border-b-2 border-gray-100 pb-2'>
          Confirm Deletion
        </ModalHeader>
        <ModalBody className='my-4'>
          Are you sure you want to delete <strong className='text-red-500'>{categoryName}</strong>?
          <br />
          This action cannot be undone.
        </ModalBody>
        <ModalFooter className='border-t-2 border-gray-100 pt-3'>
          <Button
            color="secondary"
            onClick={toggle}
            className='mr-2 hover:bg-gray-100 rounded-2'
          >
            Cancel
          </Button>
          <Button
            color="danger"
            onClick={handleDelete}
            className='hover:bg-red-700 d-flex justify-content-center align-items-center rounded-2'
          >
            {
              loading ?<Spinner>
                Loading...
              </Spinner>: "Delete"
            }

          </Button>
        </ModalFooter>
      </div>
    </Modal>
  );
};

export default DeleteConfirmationModal