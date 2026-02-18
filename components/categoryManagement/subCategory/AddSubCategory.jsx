"use client";
import { ADMIN_ADD_SUB_CATEGORY, ADMIN_GET_SUBCATEGORY } from '@/constant';
import { usePostApiCall } from '@/hooks/usePostApi';
import { usePutApi } from '@/hooks/usePutApi';
import React, { useEffect, useState } from 'react';
import {
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  FormText,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  FormFeedback,
  Spinner,
  Alert
} from 'reactstrap';

const AddSubCategory = ({ initialData = {}, toggle, isupdate = false, updateId = null, updateOriginalData, updateUpdatedData }) => {
  const SubCategorySuccessMessage = "SubCategory added Successfully"
  const SubCategoryUpdateMessage = "SubCategory updated Successfully"
  // post api call
  const { postData: AddSubCategory, loading: SubCategoryLoading, error: addsubCategoryError } = usePostApiCall(true, SubCategorySuccessMessage, toggle)

  //  put api call
  const { putData: updateSubCategory, loading: SubCategoryUpdateLoading, error: updateCategoryError } = usePutApi(true, SubCategoryUpdateMessage, toggle)
  const [Errors, setErrors] = useState({})
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
  });

  const handleChange = (e) => {
    let slug = e.target.value.toLocaleLowerCase().split(" ").join("-")
    setFormData({
      ...formData,
      name: e.target.value,
      slug: slug
    })
  };


  useEffect(() => {
    if (initialData && isupdate) {
      setFormData({
        name: initialData.name || "",
        slug: initialData.slug || "",
      })
    }
  }, [initialData])


  const Submit = async () => {
    let newerror = {}
    if (!formData.name) {
      newerror.name = "name is required"
    }

    setErrors(newerror)
    if (formData.name) {
      if (initialData && isupdate) {
        let UpdatedData = await updateSubCategory(`${ADMIN_GET_SUBCATEGORY}${updateId}/update/`, formData)
        // update subcategory
        if (UpdatedData) {
          updateUpdatedData(UpdatedData)
        }
      }
      else {
        // add subcategory
        let isAdded = await AddSubCategory(ADMIN_ADD_SUB_CATEGORY, formData)
        if (isAdded) {
          updateOriginalData(isAdded)
        }
      }
    }

  }


  return (
    <Modal isOpen={true} toggle={toggle} centered className='p-4' backdrop={false}>
      <div className='shadow'>
        <ModalHeader className='' tag="h3" toggle={toggle}>{isupdate ? "Update Category":"Add SubCategory" }</ModalHeader>
        <ModalBody className='p-4 '>
          <FormGroup>
            <Label for="name">SubCategory Name *</Label>
            <Input
              type="text"
              name="name"
              id="name"
              value={formData.name}
              onChange={handleChange}
              maxLength="100"
              invalid={!!Errors.name}
            />
            <FormFeedback>
              {Errors.name}
            </FormFeedback>
          </FormGroup>

          <FormGroup>
            <Label for="slug">Slug *</Label>
            <Input
              type="text"
              name="slug"
              id="slug"
              value={formData.slug}
              disabled={true}
              maxLength="255"
              required
            />
            <FormText>Unique identifier for the subcategory URL</FormText>
          </FormGroup>


          {/* error message Display */}
          {
            addsubCategoryError && Object.entries(addsubCategoryError).map(([field, messages]) => (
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
            ))
          }
        </ModalBody>
        <ModalFooter>
          <Button color="primary" onClick={Submit} className='rounded shadow d-flex justify-content-center align-content-center'>
            {
              SubCategoryLoading ? <Spinner>
                Loading...
              </Spinner> : "Submit"
            }

          </Button>{' '}
          <Button color="secondary" onClick={toggle} className='rounded shadow'>
            Cancel
          </Button>
        </ModalFooter>
      </div>
    </Modal>
  );
};

export default AddSubCategory;