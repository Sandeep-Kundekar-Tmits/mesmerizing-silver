import { Button, FormGroup, FormText, Label, Modal, ModalBody, ModalFooter, ModalHeader } from "reactstrap"

const ViewSubCategory = ({toggle,formData}) => {
    return (
        <Modal isOpen={true} toggle={toggle} centered className='p-4' backdrop={false}>
            <div className='shadow'>
                <ModalHeader className='' tag="h3" toggle={toggle}>SubCategory Details</ModalHeader>
                <ModalBody className='p-4'>
                    <FormGroup className="">
                        <Label tag="h4" className="fw-bold">SubCategory Name -</Label>
                        <div className="form-control-plaintext">
                            {formData?.name || "N/A"}
                        </div>
                    </FormGroup>

                    <FormGroup>
                        <Label tag="h4" className="fw-bold">Slug -</Label>
                        <div className="form-control-plaintext">
                            {formData?.slug || "N/A"}
                        </div>
                        <FormText>Unique identifier for the subcategory URL</FormText>
                    </FormGroup>

                    {/* Display any error messages if needed */}
                    {/* {addsubCategoryError && Object.entries(addsubCategoryError).map(([field, messages]) => (
        <div key={field}>
          {Array.isArray(messages) ? (
            messages.map((message, index) => (
              <Alert color='danger' key={`${field}-${index}`} className="error-message">
                {field}: {message}
              </Alert>
            ))
          ) : (
            <Alert color='danger' key={field} className="error-message">
              {field}: {messages}
            </Alert>
          )}
        </div>
      ))} */}
                </ModalBody>
                <ModalFooter>
                    <Button color="secondary" onClick={toggle} className='rounded shadow'>
                        Close
                    </Button>
                </ModalFooter>
            </div>
        </Modal>
    )
}
export default ViewSubCategory