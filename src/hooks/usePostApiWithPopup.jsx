import { useState, useCallback } from 'react';
import { Spinner, Modal, ModalHeader, ModalBody, ModalFooter, Button } from 'reactstrap';

export const usePostApiWithPopup = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  const toggleModal = () => setModalOpen(!modalOpen);

  const renderModal = () => (
    <Modal isOpen={modalOpen} toggle={toggleModal} centered>
      <ModalHeader toggle={loading ? undefined : toggleModal}>
        {loading ? 'Processing...' : (error ? 'Error' : 'Success')}
      </ModalHeader>
      <ModalBody className="text-center">
        {loading ? (
          <div>
            <Spinner color="primary" className="mb-2" />
            <p>Please wait while we process your request...</p>
          </div>
        ) : error ? (
          error.message || 'An error occurred during the request'
        ) : (
          'Request completed successfully!'
        )}
      </ModalBody>
      <ModalFooter>
        {!loading && (
          <>
            <Button color="secondary" onClick={toggleModal}>
              Cancel
            </Button>
            <Button 
              color={error ? 'danger' : 'primary'} 
              onClick={() => {
                toggleModal();
                setError(null);
                setSuccess(false);
              }}
            >
              OK
            </Button>
          </>
        )}
      </ModalFooter>
    </Modal>
  );


  // api call
  const apifunc = useCallback(async (url, body) => {
    setLoading(true);
    setError(null);
    setData(null);
    setSuccess(false);
    setModalOpen(true);

    try {
      const response = await fetch(url, {
        method: 'POST',
        credentials: "include",
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'POST request failed');
      }

      setData(result);
      setSuccess(true);
      return result;
    } catch (err) {
      setError(err);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { 
    apifunc, 
    data, 
    loading, 
    error, 
    success,
    renderModal,
    toggleModal
  };
};