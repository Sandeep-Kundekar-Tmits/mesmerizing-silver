"use client"
import {
    Offcanvas, OffcanvasHeader, OffcanvasBody,
    ListGroupItem, FormGroup, Label, Input, Button, Badge, Collapse,
    Spinner
} from 'reactstrap';
import { useRouter, useSearchParams } from 'next/navigation';
import { useState, useCallback, useMemo, useEffect } from 'react';
import { FaChevronDown, FaChevronUp, FaFilter, FaTimes } from 'react-icons/fa';
import CustomSlider from '../CustomSlider';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';
import { useCustomPostApi } from '@/hooks/CustomerHooks/useCustomPostApi';
import { GET_FILTERED_INFO } from '@/constant';
import FilterSkeleton from '../skeletons/FilterSkeleton';

const FilterSideBar = ({ toggle, isOpen, pathname }) => {
    const router = useRouter();
    const [priceRange, setPriceRange] = useState([900, 14600]);
    const searchParams = useSearchParams()
    const [selectedStyles, setSelectedStyles] = useState([]);
    const [selectedTags, setSelectedTags] = useState([]);
    const [selectedSubCategories, setSelectedSubCategories] = useState([]);
    const [weightRange, setWeightRange] = useState([3.0]);
    const [openSections, setOpenSections] = useState({
        price: true,
        styles: false,
        tags: false,
        weight: false,
        categories: false
    });
    const [SelectedFilters, setSelectedFilter] = useState([])

    const [filterData, setFilterData] = useState({})
    // defining the get Filter content
    const { postData: GetCollectionFilters, data: CollectionFilterData, loading: FilterDataLoading } = useCustomPostApi()

    useEffect(() => {
        GetCollectionFilters(GET_FILTERED_INFO, {
            "category": pathname.split("/")[2] ? pathname.split("/")[2] : "",
            "sub-category": pathname.split("/")[3] ? pathname.split("/")[3] : ""
        })
    }, [pathname])

    useEffect(() => {
        if (CollectionFilterData) {
            setFilterData(CollectionFilterData)
        }
    }, [CollectionFilterData])

    // setting the previous filter data
    useEffect(() => {
        const filters = []
        const minPrice = searchParams.get("min_price");
        const maxPrice = searchParams.get("max_price");
        const styles = searchParams.get("styles")
        const tags = searchParams.get("tags")
        const sub_categories = searchParams.get("sub_categories")
        const min_weight = searchParams.get("min_weight")
        if (minPrice || maxPrice) {
            setPriceRange([
                minPrice || priceRange[0], // Fallback to existing min if not in URL
                maxPrice || priceRange[1], // Fallback to existing max if not in URL
            ]);
            filters.push(minPrice)
            filters.push(maxPrice)
        }
        if (styles) {
            setSelectedStyles(searchParams.get("styles").split(','))
            searchParams.get("styles").split(',').forEach((ele) => {
                filters.push(ele)
            })
        }
        if (tags) {
            setSelectedTags(searchParams.get("tags").split(","))
            searchParams.get("tags").split(",").forEach((ele) => {
                filters.push(ele)
            })
        }
        if (sub_categories) {
            setSelectedSubCategories(searchParams.get("sub_categories").split(","))
            searchParams.get("sub_categories").split(",").forEach((ele) => {
                filters.push(ele)
            })
        }
        if (min_weight) {
            setWeightRange([searchParams.get("min_weight")])
            filters.push(min_weight)
        }

        setSelectedFilter(filters)

    }, [searchParams])

    const toggleSection = useCallback((section) => {
        setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
    }, []);

    const handleStyleToggle = useCallback((style) => {
        setSelectedStyles(prev =>
            prev.includes(style)
                ? prev.filter(s => s !== style)
                : [...prev, style]
        );
    }, []);

    const handleTagToggle = useCallback((tag) => {
        setSelectedTags(prev =>
            prev.includes(tag)
                ? prev.filter(t => t !== tag)
                : [...prev, tag]
        );
    }, []);

    const handleSubCategoryToggle = useCallback((id) => {
        setSelectedSubCategories(prev =>
            prev.includes(id)
                ? prev.filter(sc => sc !== id)
                : [...prev, id]
        );
    }, []);

    const handlePriceChange = useCallback((newValue) => {
        setPriceRange(newValue);
    }, []);

    const handleWeightChange = useCallback((newValue) => {
        setWeightRange(newValue);
    }, []);

    const applyFilters = useCallback(() => {
        const queryParams = new URLSearchParams();

        // Add price filter if not default
        if (priceRange[0] !== filterData?.price_range?.min_price ||
            priceRange[1] !== filterData?.price_range?.max_price) {
            queryParams.append('min_price', priceRange[0]);
            queryParams.append('max_price', priceRange[1]);
        }

        // Add styles if any selected
        if (selectedStyles.length > 0) {
            queryParams.append('styles', selectedStyles.join(','));
        }

        // Add tags if any selected
        if (selectedTags.length > 0) {
            queryParams.append('tags', selectedTags.join(','));
        }

        // Add subcategories if any selected
        if (selectedSubCategories.length > 0) {
            queryParams.append('sub_categories', selectedSubCategories.join(','));
        }

        // Add weight filter if not default
        if (weightRange[0] !== filterData.weight_range.min_weight) {
            queryParams.append('min_weight', weightRange[0]);
        }


        // Navigate with new query params
        router.push(`${pathname}?${queryParams.toString()}`);
        toggle()
        // Close the sidebar
        // toggle();
    }, [priceRange, selectedStyles, selectedTags, selectedSubCategories, weightRange, router, toggle, pathname]);

    const resetFilters = useCallback(() => {
        setPriceRange([filterData.price_range?.min_price, filterData?.price_range?.max_price]);
        setSelectedStyles([]);
        setSelectedTags([]);
        setSelectedSubCategories([]);
        setWeightRange([filterData.weight_range.min_weight]);
    }, [filterData]);

    // Format price with commas
    const formatPrice = useCallback((price) => {
        return new Intl.NumberFormat('en-IN').format(price);
    }, []);

    // Calculate active filter count
    const activeFilterCount = useMemo(() => {
        return selectedStyles.length +
            selectedTags.length +
            selectedSubCategories.length +
            (priceRange[0] > filterData?.price_range?.min_price ? 1 : 0) +
            (priceRange[1] < filterData?.price_range?.max_price ? 1 : 0) +
            (weightRange[0] > filterData?.weight_range?.min_weight ? 1 : 0);
    }, [selectedStyles, selectedTags, selectedSubCategories, priceRange, weightRange, filterData]);




    return (
        <Offcanvas isOpen={isOpen} toggle={toggle} direction="end" className="filter-sidebar" style={{ maxWidth: "320px" }}>
            <OffcanvasHeader className='fw-bolder border-bottom d-flex align-items-center justify-content-between ' toggle={toggle}>
                <div className="d-flex align-items-center">
                    <FaFilter className="me-2 text-danger" />
                    <span className="fs-5">Filters</span>
                    {activeFilterCount > 0 && (
                        <Badge color="danger" pill className="ms-2 rounded-pill">
                            {activeFilterCount}
                        </Badge>
                    )}
                </div>
            </OffcanvasHeader>

            <OffcanvasBody className='p-0'>
                {
                    FilterDataLoading ?
                        <FilterSkeleton /> :
                        <ListGroupItem className='overflow-y-auto overflow-x-hidden bg-white' style={{ height: "calc(100vh - 120px)" }}>
                            {/* Price Range Filter */}
                            {
                                SelectedFilters.length >= 1 &&
                                <>
                                    <h6 className='text-muted ms-3 fw-bolder mt-2'>Applied Filters</h6>
                                    <div className='d-flex px-3 flex-wrap gap-2 mt-2'>
                                        {
                                            SelectedFilters.map((ele) => {
                                                return (
                                                    <Badge>{ele}</Badge>
                                                )
                                            })
                                        }
                                    </div>
                                </>
                            }
                            <div className="mb-1 border-bottom pb-1 px-3">
                                <div
                                    className="d-flex justify-content-between align-items-center cursor-pointer py-2"
                                    onClick={() => toggleSection('price')}
                                    aria-expanded={openSections.price}
                                    aria-controls="price-section"
                                >
                                    <h6 className="fw-bold mb-0">Price</h6>
                                    {openSections.price ? <FaChevronUp className="text-muted" /> : <FaChevronDown className="text-muted" />}
                                </div>
                                <Collapse isOpen={openSections.price} id="price-section">
                                    <div className="mt-3">
                                        <div className="d-flex justify-content-between mb-3">
                                            <div className="border rounded p-2 text-center bg-light" style={{ width: '45%' }}>
                                                <div className="text-muted small">Min</div>
                                                <div className="fw-bold">₹{formatPrice(priceRange[0])}</div>
                                            </div>
                                            <div className="border rounded p-2 text-center bg-light" style={{ width: '45%' }}>
                                                <div className="text-muted small">Max</div>
                                                <div className="fw-bold">₹{formatPrice(priceRange[1])}</div>
                                            </div>
                                        </div>
                                        <div className="px-2">
                                            <CustomSlider
                                                min={filterData?.price_range?.min_price}
                                                max={filterData?.price_range?.max_price}
                                                value={priceRange}
                                                onChange={handlePriceChange}
                                            />
                                        </div>
                                        <div className="d-flex justify-content-between mt-2">
                                            <small className="text-muted">₹{formatPrice(filterData?.price_range?.min_price)}</small>
                                            <small className="text-muted">₹{formatPrice(filterData?.price_range?.max_price)}</small>
                                        </div>
                                    </div>
                                </Collapse>
                            </div>

                            {/* Styles Filter */}
                            
                            {/* Weight Filter */}
                            <div className="mb-1 border-bottom pb-1 px-3">
                                <div
                                    className="d-flex justify-content-between align-items-center cursor-pointer py-2"
                                    onClick={() => toggleSection('weight')}
                                    aria-expanded={openSections?.weight}
                                    aria-controls="weight-section"
                                >
                                    <h6 className="fw-bold mb-0">Weight (grams)</h6>
                                    {openSections?.weight ? <FaChevronUp className="text-muted" /> : <FaChevronDown className="text-muted" />}
                                </div>
                                <Collapse isOpen={openSections?.weight} id="weight-section">
                                    <div className="mt-3">
                                        <div className="d-flex justify-content-between mb-3">
                                            <div className="border rounded p-2 text-center bg-light" style={{ width: '45%' }}>
                                                <div className="text-muted small">Min</div>
                                                <div className="fw-bold">{weightRange[0]}g</div>
                                            </div>
                                            {filterData?.weight_range?.max_weight && (
                                                <div className="border rounded p-2 text-center bg-light" style={{ width: '45%' }}>
                                                    <div className="text-muted small">Max</div>
                                                    <div className="fw-bold">{filterData?.weight_range?.max_weight}g</div>
                                                </div>
                                            )}
                                        </div>
                                        <div className="px-2">
                                            <Slider
                                                range
                                                min={filterData?.weight_range?.min_weight}
                                                max={filterData?.weight_range?.max_weight || 100}
                                                value={weightRange}
                                                onChange={handleWeightChange}
                                                trackStyle={[{ backgroundColor: '#1976d2' }]}
                                                handleStyle={[
                                                    { borderColor: '#1976d2', backgroundColor: '#fff' },
                                                    { borderColor: '#1976d2', backgroundColor: '#fff' }
                                                ]}
                                                railStyle={{ backgroundColor: '#ccc' }}
                                            />
                                        </div>
                                        <div className="d-flex justify-content-between mt-2">
                                            <small className="text-muted">{filterData?.weight_range?.min_weight}g</small>
                                            <small className="text-muted">{filterData?.weight_range?.max_weight}g</small>
                                        </div>
                                    </div>
                                </Collapse>
                            </div>

                            {/* Sub Categories Filter */}
                            <div className="mb-1 px-3 border-bottom">
                                <div
                                    className="d-flex justify-content-between align-items-center cursor-pointer py-2"
                                    onClick={() => toggleSection('categories')}
                                    aria-expanded={openSections?.categories}
                                    aria-controls="categories-section"
                                >
                                    <h6 className="fw-bold mb-0">Collections</h6>
                                    {openSections?.categories ? <FaChevronUp className="text-muted" /> : <FaChevronDown className="text-muted" />}
                                </div>
                                <Collapse isOpen={openSections?.categories} id="categories-section">
                                    <FormGroup className="mt-2">
                                        {filterData?.sub_categories?.map((category) => (
                                            <div key={`category-${category?.sub_category_id}`} className="mb-2 d-flex align-items-center">
                                                <Input
                                                    type="checkbox"
                                                    id={`category-${category?.sub_category_id}`}
                                                    checked={selectedSubCategories?.includes(category?.sub_category__name)}
                                                    onChange={() => handleSubCategoryToggle(category?.sub_category__name)}
                                                    className="me-2"
                                                />
                                                <Label
                                                    for={`category-${category?.sub_category__name}`}
                                                    className="mb-0 cursor-pointer"
                                                >
                                                    {category?.sub_category__name}
                                                </Label>
                                            </div>
                                        ))}
                                    </FormGroup>
                                </Collapse>
                            </div>
                            <div className="mb-1 border-bottom pb-1 px-3">
                                <div
                                    className="d-flex justify-content-between align-items-center cursor-pointer py-2"
                                    onClick={() => toggleSection('styles')}
                                    aria-expanded={openSections?.styles}
                                    aria-controls="styles-section"
                                >
                                    <h6 className="fw-bold mb-0">Styles</h6>
                                    {openSections?.styles ? <FaChevronUp className="text-muted" /> : <FaChevronDown className="text-muted" />}
                                </div>
                                <Collapse isOpen={openSections?.styles} id="styles-section">
                                    <FormGroup className="mt-2">
                                        {filterData?.styles?.map((style, index) => (
                                            <div key={`style-${index}`} className="mb-2 d-flex align-items-center">
                                                <Input
                                                    type="checkbox"
                                                    id={`style-${index}`}
                                                    checked={selectedStyles.includes(style)}
                                                    onChange={() => handleStyleToggle(style)}
                                                    className="me-2"
                                                />
                                                <Label
                                                    for={`style-${index}`}
                                                    className="mb-0 cursor-pointer"
                                                >
                                                    {style}
                                                </Label>
                                            </div>
                                        ))}
                                    </FormGroup>
                                </Collapse>
                            </div>

                            {/* Tags Filter */}
                            <div className="mb-1 border-bottom pb-1 px-3">
                                <div
                                    className="d-flex justify-content-between align-items-center cursor-pointer py-2"
                                    onClick={() => toggleSection('tags')}
                                    aria-expanded={openSections?.tags}
                                    aria-controls="tags-section"
                                >
                                    <h6 className="fw-bolder mb-0">Tags</h6>
                                    {openSections?.tags ? <FaChevronUp className="text-muted" /> : <FaChevronDown className="text-muted" />}
                                </div>
                                <Collapse isOpen={openSections?.tags} id="tags-section">
                                    <FormGroup className="mt-2">
                                        {filterData?.tags?.map((tag, index) => {
                                            if (tag == null) return null;  // Proper null/undefined check

                                            return (
                                                <div key={`tag-${index}`} className="mb-2 d-flex align-items-center">
                                                    <Input
                                                        type="checkbox"
                                                        id={`tag-${index}`}
                                                        checked={selectedTags.includes(tag)}
                                                        onChange={() => handleTagToggle(tag)}
                                                        className="me-2"
                                                    />
                                                    <Label
                                                        htmlFor={`tag-${index}`}  // Changed 'for' to 'htmlFor' (React syntax)
                                                        className="mb-0 cursor-pointer"
                                                        onClick={() => handleTagToggle(tag)}  // Added click handler to label too
                                                    >
                                                        {tag}
                                                    </Label>
                                                </div>
                                            );
                                        })}
                                    </FormGroup>
                                </Collapse>
                            </div>

                        </ListGroupItem>
                }


                {/* Sticky Action Buttons */}
                <div className="position-sticky bottom-0 bg-white border-top p-3 shadow-sm">
                    <div className="d-flex gap-3">
                        <Button
                            color="danger"
                            onClick={resetFilters}
                            className="flex-grow-1 py-2 btn-outline-danger rounded-2"
                            outline
                            disabled={activeFilterCount === 0}
                        >
                            Reset All
                        </Button>
                        <Button
                            color="danger"
                            onClick={applyFilters}
                            className="flex-grow-1 py-2 rounded-2 d-flex justify-content-center align-content-center"
                        >
                            Apply Filters
                        </Button>
                    </div>
                </div>
            </OffcanvasBody>
        </Offcanvas>
    );
};

export default FilterSideBar;