"use client"
import React, { useState, useEffect } from 'react';
import {
  Row,
  Col,
  Form,
  Button,
  Card,
  CardHeader,
  CardBody,
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Spinner,
  Alert,
} from 'reactstrap';

import ProductBasicInfo from './addProducts/ProductBasicInfo';
import ProductPricing from './addProducts/ProductPricing';
import ProductInventory from './addProducts/ProductInventory';
import ProductShipping from './addProducts/ProductShipping';
import ProductCategory from './addProducts/ProductCategory';
import ProductFeatures from './addProducts/ProductFeatures';
import ProductAttributes from './addProducts/ProductAttributes';
import ProductSEO from './addProducts/ProductSEO';
import ProductImages from './addProducts/ProductImage';
import { usePostApiCall } from '@/hooks/usePostApi';
import { ADMIN_ADD_NEW_PRODUCT, ADMIN_GET_ALL_AGES, ADMIN_GET_ALL_TAGS, ADMIN_GET_PRODUCTS } from '@/constant';
import { useGetApiCall } from '@/hooks/useGetApi';
import { getUpdatedData } from '@/utilities/ms-adminUtiliti';
import { usePutApi } from '@/hooks/usePutApi';
import ProductTarget from './addProducts/ProdcutTarget';

const ProductForm = ({ initialData = null, ages, onSubmit, toggle, isUpdate = false, UpdateId, updateProduct }) => {
  const ProductAddedSuccessMessage = "Product added Successfully"
  const ProductUpdateSuccessMessage = "Product Updated Succcessfully"
  // calling Addproduct api
  const { postData: addProduct, loading: addProductLoading, } = usePostApiCall(true, ProductAddedSuccessMessage, toggle)
  //  calling all Tags
  const { apifunc: getAllTags } = useGetApiCall(true)
  //  calling all Ages
  const { apifunc: getAllAges } = useGetApiCall(true)

  // get specific product
  const { apifunc: GetProduct, data: productData, loading: ProductLoading } = useGetApiCall(true)
  // update Product api
  const { putData: updateProductfunc, loading: updateProductLoading } = usePutApi(true, ProductUpdateSuccessMessage, toggle)

  // new Images while updating product
  const [newImage, setNewImages] = useState([])
  const [selectedCategorySubCategory, setSelectedCategorySubCatgeory] = useState({
    category: "",
    subCategory: ""
  })
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    is_active: true,
    highlight: '',
    description: '',
    keywords: '',
    tags: [],
    priority: null,
    sku: '',
    style: '',
    mrp: 0,
    mrp_percent: 0,
    mpr_discount: 0,
    sale_price: 0,
    deal_price: 0,
    weight: null,
    weight_unit: 'g',
    dimensions: '',
    dimen_length: null,
    dimen_length_unit: 'mm',
    dimen_width: null,
    dimen_width_unit: 'mm',
    material: '',
    stone_details: '',
    care_instructions: '',
    certification_info: '',
    in_stock: true,
    max_purchase_qty: 2,
    free_shipping: false,
    age: [],
    for_gender: null,
    meta_title: '',
    meta_desc: '',
    category_slug: null,
    sub_category_slug: null,
    is_best_featured: false,
    is_category_featured: false,
    images: []
  });


  useEffect(() => {
    if (isUpdate && UpdateId) {
      const fetchData = async () => {
        try {
          // First fetch the product details
          const productResponse = await GetProduct(`${ADMIN_GET_PRODUCTS}${UpdateId}`);
          setSelectedCategorySubCatgeory({
            ...selectedCategorySubCategory,
            category: productResponse?.category_slug,
            subCategory: productResponse?.sub_category_slug
          })
          // Initialize the form data with productResponse
          const baseFormData = {
            name: productResponse?.name || "",
            slug: productResponse?.slug || "",
            is_active: productResponse?.is_active || false,
            highlight: productResponse?.highlight || '',
            description: productResponse?.description || '',
            keywords: productResponse?.keywords || '',
            priority: productResponse?.priority || null,
            sku: productResponse?.sku || '',
            style: productResponse?.style || '',
            mrp: productResponse?.mrp || 0,
            mrp_percent: productResponse?.mrp_percent || 0,
            mpr_discount: productResponse?.mpr_discount || 0,
            sale_price: productResponse?.sale_price || 0,
            deal_price: productResponse?.deal_price || 0,
            weight: productResponse?.weight || null,
            weight_unit: productResponse?.weight_unit || 'g',
            dimensions: productResponse?.dimensions || '',
            dimen_length: productResponse?.dimen_length || null,
            dimen_length_unit: productResponse?.dimen_length_unit || 'mm',
            dimen_width: productResponse?.dimen_width || null,
            dimen_width_unit: productResponse?.dimen_width_unit || 'mm',
            material: productResponse?.material || '',
            stone_details: productResponse?.stone_details || '',
            care_instructions: productResponse?.care_instructions || '',
            certification_info: productResponse?.certification_info || '',
            in_stock: productResponse?.in_stock || true,
            max_purchase_qty: productResponse?.max_purchase_qty || 2,
            free_shipping: productResponse?.free_shipping || false,
            for_gender: productResponse?.for_gender || null,
            meta_title: productResponse?.meta_title || '',
            meta_desc: productResponse?.meta_desc || '',
            category_slug: productResponse?.category_slug || null,
            sub_category_slug: productResponse?.sub_category_slug || null,
            is_best_featured: productResponse?.is_best_featured || false,
            is_category_featured: productResponse?.is_category_featured || false,
            images: productResponse?.images || [],
          };

          // Then fetch tags and ages
          const [tags, ages] = await Promise.all([
            getAllTags(ADMIN_GET_ALL_TAGS),
            getAllAges(ADMIN_GET_ALL_AGES)
          ]);

          setFormData({
            ...baseFormData,
            tags: tags?.filter(ele => productResponse?.tags?.some(id => id === ele?.id))
              .map(tag => ({ value: tag.name, label: tag.name, id: tag.id })),
            age: ages?.filter(ele => productResponse?.age?.some(id => id === ele?.id))
              .map(ele => ({
                label: ele?.age_range,
                value: ele?.age_range,
                id: ele?.id,
                name: ele?.name,
                display_order: ele?.display_order
              }))
          });
        } catch (error) {
          console.error("Error fetching data:", error);
          // You might want to handle this error state differently
        }
      };

      fetchData();
    }
  }, [isUpdate, UpdateId]);

  const [Errors, setErrors] = useState({})


  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "name") {
      setFormData(prev => ({
        ...prev,
        name: value,
        slug: value.toLocaleLowerCase().split(" ").join("-")
      }));
    }
    else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }

  };

  const handleNumberChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value === '' ? null : Number(value)
    }));
  };

  const handleDecimalChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value === '' ? null : parseFloat(value)
    }));
  };

  const handleSelectChange = (name, selectedOptions) => {
    if (name === "category_slug" || name === "sub_category_slug") {
      setFormData(prev => {
        // Get current category and subcategory values
        const currentCategory = name === "category_slug" ? selectedOptions : prev.category_slug;
        const currentSubCategory = name === "sub_category_slug" ? selectedOptions : prev.sub_category_slug;

        // Split existing keywords and clean them
        let keywordsArray = prev.keywords.split(",")
          .map(k => k.trim())
          .filter(Boolean);

        // Remove ALL previous category and subcategory values
        keywordsArray = keywordsArray.filter(keyword => {
          return keyword !== prev.category_slug && keyword !== prev.sub_category_slug;
        });

        // Add current values (if they exist)
        if (currentCategory) keywordsArray.unshift(currentCategory);
        if (currentSubCategory && name !== "category_slug") keywordsArray.unshift(currentSubCategory);

        return {
          ...prev,
          [name]: selectedOptions,
          keywords: keywordsArray.join(",")
        };
      });
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: selectedOptions
      }));
    }
  };
  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setFormData(() => {
      return {
        ...formData,
        images: files
      }
    })
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {}
    if (!formData.name) newErrors.name = 'Product name is required'
    if (!formData.slug) newErrors.slug = "slug is required"
    if (formData.tags.length === 0) newErrors.tags = "tags are required"
    if (!formData.mrp) newErrors.mrp = "MRP is required"

    if (!formData.material) newErrors.material = "material is required"
    if (formData.age.length === 0) newErrors.age = "Age is required"
    if (formData.images.length < 1) newErrors.images = "Images are required"
    if (!formData.category_slug) newErrors.category_slug = "Category is required"
    if (!formData.sub_category_slug) newErrors.sub_category_slug = "Sub Category is required"
    setErrors(newErrors)

    if (initialData && isUpdate) {
      if (Object.keys(newErrors).length === 0) {
        // update product
        let newValue = {
          ...formData,
          age: formData.age.map((ele) => ele?.id),
          tags: formData.tags.map((ele) => ele?.id)
        };
        // converting in to form data

        const ProductFormData = new FormData();

        for (const key in newValue) {
          const value = newValue[key];

          if (value === null || value === undefined) continue;

          if (Array.isArray(value)) {
            let images = [...value]; // Start with existing images

            // Add new images if they exist
            if (newImage.length >= 1) {
              images = [...value, ...newImage];
            }

            images.forEach((item, index) => {
              if (key === "images") {
                if (item instanceof File) {
                  // New image (File object)
                  ProductFormData.append(`images[${index}][name]`, item);
                  ProductFormData.append(`images[${index}][name_m]`, item);
                  ProductFormData.append(`images[${index}][alt_text]`, '');
                } else {
                  // Existing image (probably an object with ID/path)
                  ProductFormData.append(`images[${index}][id]`, item.id || '');
                  ProductFormData.append(`images[${index}][name]`, item.name || '');
                  ProductFormData.append(`images[${index}][alt_text]`, item.alt_text || '');
                  // Add any other existing image properties you need to maintain
                }
              }
            });



            // Check if `tags` and `age` exist before attempting to loop through them
            if (newValue.tags && Array.isArray(newValue.tags)) {
              newValue.tags.forEach(tag => ProductFormData.append('tags', tag));
            }

            if (newValue.age && Array.isArray(newValue.age)) {
              newValue.age.forEach(age => ProductFormData.append('age', age));
            }
          } else if (typeof value === 'object' && !(value instanceof File)) {
            ProductFormData.append(key, JSON.stringify(value));
          } else {
            ProductFormData.append(key, value);
          }
        }

        let updated = await updateProductfunc(`${ADMIN_GET_PRODUCTS}${UpdateId}/update/`, ProductFormData, true)
        if (updated) {
          updateProduct(updated)
        }
      }



    }

    // add new Proudct
    else {
      if (Object.keys(newErrors).length === 0) {
        let newValue = {
          ...formData,
          age: formData.age.map((ele) => ele?.id),
          tags: formData.tags.map((ele) => ele?.id)
        };

        const formFiledata = new FormData();

        for (const key in newValue) {
          const value = newValue[key];

          if (value === null || value === undefined) continue;

          if (Array.isArray(value)) {
            value.forEach((item, index) => {
              if (key === "images") {
                formFiledata.append(`images[${index}][name]`, item);       // File instance for desktop image
                formFiledata.append(`images[${index}][name_m]`, item);   // File instance for mobile image
                formFiledata.append(`images[${index}][alt_text]`, '');
              }
            });



            // Check if `tags` and `age` exist before attempting to loop through them
            if (newValue.tags && Array.isArray(newValue.tags)) {
              newValue.tags.forEach(tag => formFiledata.append('tags', tag));
            }

            if (newValue.age && Array.isArray(newValue.age)) {
              newValue.age.forEach(age => formFiledata.append('age', age));
            }
          } else if (typeof value === 'object' && !(value instanceof File)) {
            formFiledata.append(key, JSON.stringify(value));
          } else {
            formFiledata.append(key, value);
          }
        }

        //  calling set api
        let Product = await addProduct(ADMIN_ADD_NEW_PRODUCT, formFiledata, true)
        if (Product) {
          onSubmit(Product);
        }

      }
    }
  };


  const ageOptions = ages?.map(age => ({ value: age.id, label: age.name }));
  const genderOptions = [
    { value: 'Male', label: 'Male' },
    { value: 'Female', label: 'Female' },
    { value: 'Girls', label: 'Girls' },
    { value: 'Boys', label: 'Boys' },
    { value: 'Unisex', label: 'Unisex' }
  ];

  //  update new Images
  const updateNewImages = (newImages) => {
    setNewImages(newImages)
  }

  //  adding the loader

  return (

    <Modal isOpen={true} fade={false} size='xl' centered className='popup shadow-lg overflow-hidden' >
      <ModalHeader tag="h3">{isUpdate ? "Update Product" : "Add New Product"}</ModalHeader>
      <ModalBody>
        <Card className='border-0 '>
          {
            !isUpdate && <CardHeader className='bg-light'>
              <p className='text-muted mb-0'>Add new product to your inventory</p>
            </CardHeader>
          }
          <CardBody style={{ height: "400px" }} className='overflow-auto'>
            {
              (isUpdate && ProductLoading) ?
                <div className='d-flex h-100 w-100 justify-content-center align-items-center'>
                  <Spinner style={{ width: '3rem', height: '3rem' }}>
                    Loading...
                  </Spinner>
                </div>
                :
                <div>
                  <Row>

                    {/* Basic Information */}

                    <ProductBasicInfo
                      formData={formData}
                      handleChange={handleChange}
                      handleSelectChange={handleSelectChange}
                      errors={Errors} />

                    {/* Categories */}
                    <ProductCategory formData={formData}
                      selectedData={(isUpdate && UpdateId) && selectedCategorySubCategory}
                      handleSelectChange={handleSelectChange}
                      errors={Errors}
                    />

                    {/* Pricing */}
                    <ProductPricing formData={formData}
                      handleDecimalChange={handleDecimalChange}
                      handleNumberChange={handleNumberChange}
                      errors={Errors}
                    />

                    {/* Inventory */}
                    <ProductInventory
                      formData={formData}
                      handleChange={handleChange}
                      handleNumberChange={handleNumberChange} />

                    {/* Shipping */}
                    <ProductShipping formData={formData}
                      handleChange={handleChange}
                      handleDecimalChange={handleDecimalChange} />

                    {/* Product Features */}
                    <ProductFeatures formData={formData}
                      handleChange={handleChange} />

                    {/* Product Attributes */}
                    <ProductAttributes formData={formData}
                      handleChange={handleChange}
                      errors={Errors} />

                    {/* Target Audience */}
                    <ProductTarget
                      ageOptions={ageOptions}
                      formData={formData}
                      genderOptions={genderOptions}
                      handleSelectChange={handleSelectChange}
                      errors={Errors}
                    />

                    {/* SEO */}
                    <ProductSEO formData={formData}
                      handleChange={handleChange} />

                    {/* Images */}

                    <ProductImages
                      handleImageChange={handleImageChange}
                      formData={formData}
                      updateNewImages={updateNewImages}
                      errors={Errors}
                      ProductId={UpdateId}

                    />
                    {/*  errors messages */}
                    <div className='w-100 mt-0'>
                      {
                        Errors &&
                        Object.entries(Errors).map(([key, value]) => {
                          return (
                            <Alert color='danger' className='w-100' style={{ maxWidth: "100% !important" }}>{value}</Alert>
                          )
                        })
                      }
                    </div>
                  </Row>

                </div>

            }

          </CardBody>
        </Card>
      </ModalBody>
      <ModalFooter>

        <Button color="secondary" className='mr-2 rounded' onClick={toggle}>
          Cancel
        </Button>
        <Button color="primary" type="submit" className='px-4 rounded d-flex justify-content-center align-items-center' onClick={handleSubmit}>
          {

            (addProductLoading || updateProductLoading) ? <Spinner>
              Loading...
            </Spinner> : isUpdate ? "Update Product" : "Add Product"
          }

        </Button>

      </ModalFooter>
    </Modal>
  );
};

export default ProductForm;