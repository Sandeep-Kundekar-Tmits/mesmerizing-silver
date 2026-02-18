"use client"
import React, { useEffect, useMemo, useState } from 'react';
import {
    Button,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,
    Form,
    FormGroup,
    Label,
    Badge,
    Row,
    Col,
    Alert,
    Spinner
} from 'reactstrap';
import Select from 'react-select'
import { useGetApiCall } from '@/hooks/useGetApi';
import { ADMIN_ADD_PRODUCTS_TO_FEATURED_CATEGORY, ADMIN_GET_HOME_FEATURED_CATEGORY, ADMIN_GET_PRODUCTS } from '@/constant';
import { CiEdit } from 'react-icons/ci';
import { MdOutlineDeleteOutline } from 'react-icons/md';
import { usePostApiCall } from '@/hooks/usePostApi';

const AddCategoryFeaturedProductPopup = ({ toggle, Update }) => {
    // State management
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedProducts, setSelectedProducts] = useState([]);
    const [productCategoryList, setProductCategoryList] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState('');

    // API calls
    const { apifunc: getFeaturedCategories, data: featuredCategories } = useGetApiCall(true);
    const { apifunc: getAllProducts, data: allProducts } = useGetApiCall(true);
    const { postData: updateFeaturedCategory, loading: UpdateHomeFeaturedCategoryLoading } = usePostApiCall(true, "Products Added Successfully In To Home Featured Category", ()=>{
        toggle()
        Update()
    })

    useEffect(() => {
        getFeaturedCategories(ADMIN_GET_HOME_FEATURED_CATEGORY);
        getAllProducts(ADMIN_GET_PRODUCTS);
    }, []);

    // Memoized options
    const featuredProductOptions = useMemo(() => {
        // Filter out already selected categories
        const selectedCategoryIds = productCategoryList.map(item => item.categoryId);
        return featuredCategories
            ?.filter(cat => !selectedCategoryIds.includes(cat.id) || cat.id === editingId)
            ?.map((ele) => ({
                value: ele.name,
                label: ele.name,
                id: ele.id
            })) || [];
    }, [featuredCategories, productCategoryList, editingId]);

    const allProductOptions = useMemo(() => {
        return allProducts?.map((ele) => ({
            value: ele.name,
            label: ele.name,
            id: ele.id
        })) || [];
    }, [allProducts]);

    // Handlers
    const handleAddOrUpdateCategory = () => {
        if (!selectedCategory) {
            setError('Please select a category');
            return;
        }

        if (selectedProducts.length === 0) {
            setError('Please select at least one product');
            return;
        }

        const categoryData = {
            id: editingId || Date.now(), // Use existing ID when editing or generate new one
            category: selectedCategory.value,
            categoryId: selectedCategory.id,
            products: selectedProducts
        };

        if (editingId) {
            // Update existing category
            setProductCategoryList(prev =>
                prev.map(item =>
                    item.id === editingId ? categoryData : item
                )
            );
            setEditingId(null);
        } else {
            // Add new category
            setProductCategoryList(prev => [...prev, categoryData]);
        }

        resetForm();
    };

    const handleEditCategory = (categoryId) => {
        const categoryToEdit = productCategoryList.find(item => item.id === categoryId);
        if (categoryToEdit) {
            setSelectedCategory({
                value: categoryToEdit.category,
                label: categoryToEdit.category,
                id: categoryToEdit.categoryId
            });
            setSelectedProducts(categoryToEdit.products);
            setEditingId(categoryToEdit.id);
            setError('');
        }
    };

    const handleDeleteCategory = (categoryId) => {
        setProductCategoryList(prev => prev.filter(item => item.id !== categoryId));
        if (editingId === categoryId) {
            resetForm();
        }
    };

    const resetForm = () => {
        setSelectedCategory(null);
        setSelectedProducts([]);
        setEditingId("")
        setError('');
    };

    const handleSave = () => {
        if (productCategoryList.length === 0) {
            setError('Please add at least one category with products');
            return;
        }
        let featured = [];

        // transform the data in to our required structure
        productCategoryList.forEach(category => {
            category.products.forEach(product => {
                featured.push({
                    product_id: product.id,
                    category_id: category.categoryId
                });
            });
        });


        //  calling the for  Admin Add Product in to featured category
        updateFeaturedCategory(ADMIN_ADD_PRODUCTS_TO_FEATURED_CATEGORY, { featured: featured })
    };

    return (
        <Modal isOpen={true} centered size='xl' backdrop="static">
            <ModalHeader toggle={toggle} className='pb-2 border-bottom'>
                <h3 className='mb-0 '>Manage Featured Products by Category</h3>
            </ModalHeader>

            <ModalBody className='px-4 py-3'>
                {error && <Alert color="danger" className='py-2'>{error}</Alert>}

                <Row className='align-items-end mb-4'>
                    <Col md={4}>
                        <FormGroup>
                            <Label className='form-label'>Select Category</Label>
                            <Select
                                options={featuredProductOptions}
                                isClearable
                                value={selectedCategory}
                                onChange={(val) => {
                                    setSelectedCategory(val);
                                    setError('');
                                }}
                                className="react-select"
                                classNamePrefix="select"
                                placeholder="Search categories..."
                            />
                        </FormGroup>
                    </Col>

                    {selectedCategory && (
                        <>
                            <Col md={5}>
                                <FormGroup>
                                    <Label className='form-label'>
                                        Select Products for{' '}
                                        <Badge color="primary" pill className='ms-1'>
                                            {selectedCategory?.value}
                                        </Badge>
                                    </Label>
                                    <Select
                                        options={allProductOptions}
                                        value={selectedProducts}
                                        onChange={setSelectedProducts}
                                        isMulti
                                        className="react-select"
                                        classNamePrefix="select"
                                        placeholder="Search products..."
                                    />
                                </FormGroup>
                            </Col>

                            <Col md={3} className='d-flex align-content-center' style={{ marginBottom: "18px" }}>
                                <Button
                                    color={editingId ? 'warning' : 'primary'}
                                    className='rounded-pill shadow-sm w-100'
                                    onClick={handleAddOrUpdateCategory}
                                >
                                    {editingId ? 'Update Category' : 'Add Category'}
                                </Button>
                                {editingId && (
                                    <Button
                                        color='secondary'
                                        className='rounded-pill shadow-sm ms-2'
                                        onClick={resetForm}
                                    >
                                        Cancel
                                    </Button>
                                )}
                            </Col>
                        </>
                    )}
                </Row>

                <div className='mb-3'>
                    <h5 className='mb-3 d-flex align-items-center'>
                        <span className='me-2'>Selected Categories & Products</span>
                        <Badge color="info" pill>{productCategoryList.length}</Badge>
                    </h5>

                    {productCategoryList.length === 0 ? (
                        <div className='text-center py-4 bg-light rounded'>
                            <i className='bi bi-inbox fs-1 text-muted'></i>
                            <p className='mt-2 text-muted'>No categories added yet</p>
                        </div>
                    ) : (
                        <Row className='g-3'>
                            {productCategoryList.map((category) => (
                                <Col md={6} key={category.id}>
                                    <div className={`card border ${editingId === category.id ? ' border-2' : ''}`}>
                                        <div className="card-body p-2">
                                            <div className="d-flex justify-content-between align-items-center mb-2">
                                                <h6 className="card-title mb-0 text-truncate">
                                                    {category.category}
                                                </h6>
                                                <div>
                                                    <Button
                                                        color="link"
                                                        className='text-primary p-0 me-2'
                                                        onClick={() => handleEditCategory(category.id)}
                                                    >
                                                        <CiEdit style={{ width: "20px", height: "20px" }} />
                                                    </Button>
                                                    <Button
                                                        color="link"
                                                        className='text-danger p-0'
                                                        onClick={() => handleDeleteCategory(category.id)}
                                                    >
                                                        <MdOutlineDeleteOutline style={{ width: "20px", height: "20px" }} />
                                                    </Button>
                                                </div>
                                            </div>

                                            <div className="mt-2">
                                                {category.products.length > 0 ? (
                                                    <div className="d-flex flex-wrap gap-1">
                                                        {category.products.map((product) => (
                                                            <Badge
                                                                key={product.id}
                                                                color="light"
                                                                className="text-dark p-1 px-2 rounded-pill border"
                                                            >
                                                                {product.label}
                                                            </Badge>
                                                        ))}
                                                    </div>
                                                ) : (
                                                    <small className="text-muted">No products selected</small>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </Col>
                            ))}
                        </Row>
                    )}
                </div>
            </ModalBody>

            <ModalFooter className='border-top'>
                <Button
                    color="primary"
                    className='rounded px-4 shadow-sm d-flex justify-content-center align-content-center'
                    onClick={handleSave}
                    disabled={productCategoryList.length === 0 || UpdateHomeFeaturedCategoryLoading}
                >
                    {
                        UpdateHomeFeaturedCategoryLoading ? <Spinner>
                            Loading...
                        </Spinner> : "Save Changes"
                    }
                </Button>
                <Button
                    color="secondary"
                    onClick={toggle}
                    className='rounded px-4 shadow-sm'
                >
                    Close
                </Button>
            </ModalFooter>
        </Modal>
    );
};

export default AddCategoryFeaturedProductPopup;