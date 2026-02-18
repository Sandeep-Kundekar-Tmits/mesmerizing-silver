"use client";
import React, { useEffect, useState } from 'react';
import {
  Form,
  FormGroup,
  Label,
  Input,
  Button,
  Col,
  Row,
  FormText,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Spinner,
  Alert
} from 'reactstrap';
import BasicInfo from './addCategory/BasicInfo';
import CategoryImages from './addCategory/CategoryImages';
import CategoryDisplaySettings from './addCategory/CategoryDisplaySettings';
import CategoryContent from './addCategory/CategoryContent';
import CategorySEO from './addCategory/CategorySEO';
import { usePostApiCall } from '@/hooks/usePostApi';
import { ADMIN_POST_CATEGORY, ADMIN_UPDATE_CATEGORY } from '@/constant';
import { usePutApi } from '@/hooks/usePutApi';
import { getUpdatedData } from '@/utilities/ms-adminUtiliti';

const AddCategory = ({ initialData = {}, toggle, isToUpdate = false, selectedId, AddCategory, UpdateCategory }) => {
  const SuccessMessage = "Category added Successfully"
  const SuccessUpdateMessage = "Category is updated Successfully"
  const { postData: PostDataFunc, data: addedData, loading, error: responseError, requestSuccess: addRequestSuccess } = usePostApiCall(true, SuccessMessage, toggle) // `true` means allow to add the token in to the request
  // updated api hook
  const { putData: PutdataFunc, data: updatedMessage, error: updateResponseError, loading: updateLoading } = usePutApi(true, SuccessUpdateMessage, toggle) // `true` means allow to add the token in to the request
  const [Errors, setErrors] = useState({}) // warnigns
  const [errorObj, setErrorObj] = useState({}) // error object from api
  const [CategoryFormData, setCategoryFormData] = useState({
    name: '',
    slug: '',
    img_icon: "",
    img_icon_m: "",
    img_menu: "",
    img_menu_m: "",
    img_banner: "",
    img_banner_m: "",
    // img_icon: "",
    // img_icon_m: '',
    home_icons: false,
    is_active: true,
    menu_display: false,
    highlight: '',
    description: '',
    meta_title: '',
    meta_desc: '',
    schema_markup: '',
    home_featured: false,
  });


  //  updating the state based on initial data ,  this block is usefull for the upadting data
  useEffect(() => {
    if (initialData && isToUpdate) {
      setCategoryFormData({
        name: initialData.name || '',
        slug: initialData.slug || '',
        img_icon: initialData?.img_icon || "",
        img_icon_m: initialData?.img_icon_m || "",
        img_menu: initialData?.img_menu || "",
        img_menu_m: initialData?.img_menu_m || "",
        img_banner: initialData?.img_banner || "",
        img_banner_m: initialData?.img_banner_m || "",

        // img_icon: initialData?.img_icon || "",
        // img_icon_m: initialData?.img_icon_m || '',
        home_icons: initialData.home_icons || false,

        is_active: initialData.is_active !== undefined ? initialData.is_active : true,
        menu_display: initialData.menu_display || false,
        highlight: initialData.highlight || '',
        description: initialData.description || '',
        meta_title: initialData.meta_title || '',
        meta_desc: initialData.meta_desc || '',
        schema_markup: initialData.schema_markup || '',
        home_featured: initialData.home_featured || false,
      })
    }
  }, [initialData])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setCategoryFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));

    if (name === "name") {
      setCategoryFormData(prev => ({
        ...prev,
        name: value,
        slug: value.toLocaleLowerCase().split(" ").join("-")
      }));
    }
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setCategoryFormData(prev => ({
      ...prev,
      [name]: files[0]
    }));
  };


  //  setting the error
  useEffect(() => {
    setErrorObj(responseError)
  }, [responseError])
  // reset from
  const resetCategoryFormData = () => {
    setCategoryFormData({
      name: '',
      slug: '',
      img_icon: null,
      img_icon_m: null,
      img_menu: null,
      img_menu_m: null,
      img_banner: null,
      img_banner_m: null,
      // img_icon: null,
      // img_icon_m: null,
      home_icons: false,
      is_active: true,
      menu_display: false,
      highlight: '',
      description: '',
      meta_title: '',
      meta_desc: '',
      schema_markup: '',
      home_featured: false,
    });
  };

  const OnSubmit = async () => {
    //  comman for all
    let errors = {}
    if (!CategoryFormData?.name) {
      errors.name = "category name is required"
    }

    if (!CategoryFormData.slug) {
      errors.slug = "category slug is required"
    }
    setErrors(errors)


    // 
    if (initialData && isToUpdate) {
      //  for upadting 
      const changes = getUpdatedData(initialData, CategoryFormData)
      // converting in to form data
      const formData = new FormData();
      Object.entries(changes).forEach(([key, value]) => {
        formData.append(key, value);
      });

      // api calling
      let DataUpdated = await PutdataFunc(`${ADMIN_UPDATE_CATEGORY}${selectedId}/update/`, formData, true)
      if (DataUpdated) {
        UpdateCategory(DataUpdated) // update the original data without recalling api
      }

    }

    //  for creating new category
    else {

      if (CategoryFormData.name && CategoryFormData.slug) {
        // converting in to form data
        const formData = new FormData();
        Object.entries(CategoryFormData).forEach(([key, value]) => {
          formData.append(key, value);
        });

        // api calling 
        let newData = await PostDataFunc(ADMIN_POST_CATEGORY, formData, true) // `true` means passing the formdata
        if (newData) {
          AddCategory(newData)  // this function we will call in  when request is successfull
        }


        setErrorObj({})
      }
    }
  }


  // removing image from preview
  const handleRemoveImage = (fieldName) => {
    setCategoryFormData(prev => ({
      ...prev,
      [fieldName]: ""
    }));
  };

  return (
    <div>
      <Modal className=" shadow-lg z-3 bg-white" centered isOpen={true} toggle={toggle} size="lg" backdrop={false}>
        <ModalHeader tag="h2" toggle={toggle}>{isToUpdate ? "Update Category" : "Add Category"}</ModalHeader>
        <ModalBody className="p-5 overflow-auto " style={{ height: "400px" }}>
          {/* Basic Information */}
          <BasicInfo
            formData={CategoryFormData}
            handleChange={handleChange}
            Errors={Errors} />

          {/* Images */}
          <CategoryImages
            formData={CategoryFormData}
            handleFileChange={handleFileChange} handleRemoveImage={handleRemoveImage} />
          {/* Display Settings */}
          <CategoryDisplaySettings
            formData={CategoryFormData}
            handleChange={handleChange} />

          {/* Content */}
          <CategoryContent
            formData={CategoryFormData}
            handleChange={handleChange} />
          {/* SEO */}
          <CategorySEO
            formData={CategoryFormData}
            handleChange={handleChange} />

          {/* error message Display */}
          {
            errorObj && Object.entries(errorObj).map(([field, messages]) => (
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
          <Button disabled={loading} color="primary" className="rounded btn-solid d-flex justify-content-center align-content-center" onClick={OnSubmit}>
            {
              loading || updateLoading ?
                <Spinner >
                  Loading...
                </Spinner> : " Save And Submit"
            }
          </Button>{' '}
          <Button color="secondary" className="rounded btn-solid" onClick={() => {
            resetCategoryFormData()
            toggle()
            setErrorObj({})
          }}>
            Cancel
          </Button>
          <div>

          </div>
        </ModalFooter>
      </Modal>
    </div>
  );
};

export default AddCategory;