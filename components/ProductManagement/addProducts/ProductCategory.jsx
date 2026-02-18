import { Card, CardBody, CardHeader, FormGroup, Input, Label } from "reactstrap"
import Select from 'react-select';
import { useEffect, useState, useMemo } from "react";
import { useGetApiCall } from "@/hooks/useGetApi";
import { ADMIN_GET_ALL_CATEGORIES, ADMIN_GET_SUBCATEGORY } from "@/constant";

const ProductCategory = ({ formData, handleSelectChange, selectedData = null, errors }) => {
    const [selectedCategory, setSelectedCategory] = useState(
        selectedData?.category || ""
    );

    const [selectedSubCategory, setSelectedSubCategory] = useState(
        selectedData?.subCategory || ''
    )
    // Fetch categories
    const { apifunc: fetchCategories, data: categoriesData } = useGetApiCall(true);
    // Fetch subcategories
    const { apifunc: fetchSubCategories, data: subCategoriesData } = useGetApiCall(true);

    // Format categories options
    const categoryOptions = useMemo(() => {
        return categoriesData?.map((ele) => ({
            label: ele?.name,
            value: ele?.slug
        })) || [];
    }, [categoriesData]);

    // Format subcategories options
    const subCategoryOptions = useMemo(() => {
        if (!selectedCategory && !selectedData?.category) return [];

        return subCategoriesData?.map((ele) => ({
            label: ele?.name,
            value: ele?.slug
        })) || [];
    }, [subCategoriesData, selectedCategory, selectedData]);

    // Initialize with selected data if editing
    useEffect(() => {
        if (selectedData?.category && !selectedCategory) {
            setSelectedCategory(selectedData.category);
        }
    }, [selectedData, selectedCategory]);

    useEffect(() => {
        if (selectedData?.subCategory && !selectedSubCategory) {
            setSelectedSubCategory(selectedData.subCategory);
        }
    }, [selectedData, selectedSubCategory])

    // Fetch categories on mount
    useEffect(() => {
        fetchCategories(ADMIN_GET_ALL_CATEGORIES);
    }, [fetchCategories]);

    // Fetch subcategories when category is selected
    useEffect(() => {
        if (selectedCategory) {
            fetchSubCategories(ADMIN_GET_SUBCATEGORY);
        }
    }, [selectedCategory, fetchSubCategories]);

    return (
        <Card className='mb-4 border-0'>
            <CardHeader className='bg-light'>
                <h5 className='mb-0'>Categories</h5>
            </CardHeader>
            <CardBody>
                <FormGroup>
                    <Label for="category" className='font-weight-bold'>Category *</Label>
                    <Select
                        name="category_slug"
                        options={categoryOptions}
                        value={categoryOptions.find(opt => opt.value.toLocaleLowerCase() === selectedCategory)}
                        onChange={(selected) => {
                            setSelectedCategory(selected?.label || "");
                            handleSelectChange('category_slug', selected?.value || "");
                        }}
                        className="basic-select"
                        classNamePrefix="select"
                        placeholder="Select category..."

                    />
                    <small className="text-danger fw-bolder">{errors?.category_slug}</small>
                </FormGroup>

                <FormGroup>
                    <Label for="sub_category">Sub Category</Label>
                    <Select
                        name="sub_category_slug"
                        options={subCategoryOptions}
                        value={subCategoryOptions.find(opt => opt.value?.toLocaleLowerCase() === selectedSubCategory)}
                        onChange={(selected) => {
                            handleSelectChange('sub_category_slug', selected?.value || "")
                            setSelectedSubCategory(selected?.label || "")
                        }}
                        className="basic-select"
                        classNamePrefix="select"
                        placeholder="Select sub Category..."
                        isDisabled={!selectedCategory}
                    />
                    <small className="text-danger fw-bolder">{errors?.sub_category_slug}</small>
                </FormGroup>
            </CardBody>
        </Card>
    );
};

export default ProductCategory;