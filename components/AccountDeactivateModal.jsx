import React, { useState } from 'react';
import { Button, Modal, ModalHeader, ModalBody, ModalFooter, Spinner, Form } from 'reactstrap';

const AccountDeleteModal = ({ toggle, onDelete, loading }) => {
    const [confirmationText, setConfirmationText] = useState('');
    const isDeleteConfirmed = confirmationText.toLowerCase() === 'delete';

    return (
        <Modal isOpen={true} centered toggle={toggle} size='md' className='account-action-modal'>
            <ModalHeader className='border-0 pb-0' toggle={toggle}>
                <h4 className='fw-bold'>Permanent Deletion</h4>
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
                        <p className='mb-3 fw-semibold text-danger'>This will permanently delete your account</p>
                        <p className='text-muted mb-3'>
                            All your data will be erased immediately and cannot be recovered. 
                            This includes your profile, content, and any other information associated with your account.
                        </p>
                        <Form>
                            <label htmlFor="confirmation" className='small mb-2'>
                                Type <strong>"DELETE"</strong> to confirm:
                            </label>
                            <input
                                type="text"
                                id="confirmation"
                                className='form-control mb-3'
                                value={confirmationText}
                                onChange={(e) => setConfirmationText(e.target.value)}
                                placeholder="Type DELETE to confirm"
                            />
                        </Form>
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
                    onClick={onDelete}
                    disabled={loading || !isDeleteConfirmed}
                >
                    {loading ? (
                        <>
                            <Spinner size="sm" className='me-2' />
                            Deleting...
                        </>
                    ) : (
                        'Delete Account Permanently'
                    )}
                </Button>
            </ModalFooter>
        </Modal>
    );
};

export default AccountDeleteModal;