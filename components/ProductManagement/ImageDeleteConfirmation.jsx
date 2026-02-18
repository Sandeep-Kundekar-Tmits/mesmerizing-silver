import { BASE_URL } from '@/constant';
import React, { useState } from 'react';
import { FiAlertTriangle } from 'react-icons/fi';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Spinner } from 'reactstrap';

const ImageDeleteConfirmation = ({ ProductInfo = null, toggle, Delete, loading }) => {

    const DeleteConfirm = () => {
        Delete(ProductInfo?.id)
    }
    return (
        <Modal isOpen={true} toggle={toggle} centered>
            <ModalHeader toggle={toggle}> <div className="d-flex align-items-center">
                <FiAlertTriangle className="text-warning me-2" size={24} />
                <h5 className="mb-0">Confirm Image Deletion</h5>
            </div></ModalHeader>
            <ModalBody>
                <div className="text-center mb-3">
                    <p className="text-muted mb-4">
                        Are you sure you want to permanently delete this image? This action cannot be undone.
                    </p>
                    <img
                        src={
                            ProductInfo?.image
                                ? `${BASE_URL}/${ProductInfo.image}`
                                : ProductInfo?.name
                                    ? `${BASE_URL}/${ProductInfo.name}`
                                    : 'fallback-image-url' // or empty string ''
                        }
                        alt="Preview"
                        style={{ width: '300px', height: '200px', borderRadius: '5px' }}
                        className="img-fluid"
                    />
                </div>
            </ModalBody>
            <ModalFooter>
                <Button color="secondary" className='rounded shadow' onClick={toggle}>
                    Cancel
                </Button>
                <Button color="danger" className='rounded shadow d-flex justify-content-center align-items-center' onClick={DeleteConfirm}>
                    {
                        loading ? <Spinner>
                            Loading...
                        </Spinner> : "Delete"
                    }
                </Button>
            </ModalFooter>
        </Modal>
    );
};

export default ImageDeleteConfirmation;