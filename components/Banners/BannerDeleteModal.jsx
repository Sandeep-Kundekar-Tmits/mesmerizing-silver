import React, { useState } from 'react';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Spinner } from 'reactstrap';
const BannerDeleteModal = ({ toggle, handleConfirm, BannerName, loading }) => {
    return (
        <Modal isOpen={true} toggle={toggle} centered className=''>
            <ModalHeader toggle={toggle}>Confirm Deletion</ModalHeader>
            <ModalBody className='p-4'>
                Are you sure you want to delete the banner "{BannerName}"?
                This action cannot be undone.
            </ModalBody>
            <ModalFooter>
                <Button color="secondary" className='rounded shadow' onClick={toggle}>
                    Cancel
                </Button>
                <Button color="danger" className='rounded shadow d-flex justify-content-center align-content-center' onClick={handleConfirm} disabled={loading}>
                    {
                        loading ? <Spinner>
                            Loading...
                        </Spinner> : "Delete"
                    }
                </Button>
            </ModalFooter>
        </Modal>
    )
}
export default BannerDeleteModal