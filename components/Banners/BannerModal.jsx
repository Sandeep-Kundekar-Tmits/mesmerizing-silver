import { Button, FormFeedback, FormGroup, Input, Modal, ModalBody, ModalFooter, ModalHeader, Spinner } from "reactstrap";
import { FiUpload, FiX } from 'react-icons/fi';
import { useEffect, useState, useRef } from "react";
import { ADMIN_GET_ALL_CATEGORIES, ADMIN_GET_SUBCATEGORY, BASE_URL } from "@/constant";
import { useGetApiCall } from "@/hooks/useGetApi";

const BannerModal = ({
    toggle,
    isToUpdate = false,
    PreData = null,
    AddnewBanner = false,
    onAddNewBanner,
    onUpdateBanner,
    loading
}) => {

    // calling the categories and subcategories
    const { apifunc: GetCategory, data: CatgoryData, } = useGetApiCall(true)
    const { apifunc: GetSubCategory, data: SubCatgoryData, } = useGetApiCall(true)
    const [Category_Subcategory, setCatgory_Subcategory] = useState({
        categoryDatas: [],
        subcategoryDatas: []
    })
    const [combination, setCombination] = useState([])
    const [formData, setFormData] = useState({
        title: "",
        desc: "",
        display_order: 1,
        image: null,
        mobile_image: null,
        link_suffix: "",
        is_active: true
    });

    const [errors, setErrors] = useState({
        title: "",
        desc: "",
        display_order: "",
        image: "",
        mobile_image: "",
        link_suffix: ""
    });

    const objectUrlsRef = useRef([]);
    useEffect(() => {
        //  calling the category and subcartegory api
        GetCategory(ADMIN_GET_ALL_CATEGORIES)
        GetSubCategory(ADMIN_GET_SUBCATEGORY)
    }, [])

    useEffect(() => {
        if (!CatgoryData && !SubCatgoryData) return;

        let categorySlugs = CatgoryData?.map((ele) => {
            if (ele?.home_featured) {
                return ele?.slug
            }
        }) || [];
        let subcategorySlugs = SubCatgoryData?.map((ele) => ele?.slug) || [];

        // Build combinations like "category/subcategory"
        let combinationData = [];
        categorySlugs.forEach((cat) => {
            subcategorySlugs.forEach((subcat) => {
                combinationData.push(`${cat}/${subcat}`);
            });
        });

        setCatgory_Subcategory({
            ...Category_Subcategory,
            categoryDatas: categorySlugs,
            subcategoryDatas: subcategorySlugs,
        });
        setCombination([...combinationData, ...categorySlugs.map((ele) => `${ele}/`)])
    }, [CatgoryData, SubCatgoryData]);

    // Clean up object URLs when component unmounts
    useEffect(() => {
        return () => {
            objectUrlsRef.current.forEach(url => URL.revokeObjectURL(url));
            objectUrlsRef.current = [];
        };
    }, []);

    // Initialize form with PreData if updating
    useEffect(() => {
        if (PreData && isToUpdate) {
            setFormData({
                title: PreData.title || "",
                desc: PreData.desc || "",
                display_order: PreData.display_order || 1,
                image: PreData.image ? { imgSrc: PreData.image } : null,
                mobile_image: PreData.mobile_image ? { imgSrc: PreData.mobile_image } : null,
                link_suffix: PreData.link ? PreData.link.replace('https://mesmerizingsilver.com/collections/', '') : "",
                is_active: PreData.is_active !== undefined ? PreData.is_active : true
            });
        }
    }, [PreData, isToUpdate]);

    const handleImageUpload = (e) => {
        const { name, files } = e.target;
        if (!files || files.length === 0) return;

        const file = files[0];
        const imgSrc = URL.createObjectURL(file);
        objectUrlsRef.current.push(imgSrc);

        setFormData(prev => ({
            ...prev,
            [name]: { imgSrc, file }
        }));

        setErrors(prev => ({ ...prev, [name]: "" }));
    };

    const handleRemoveImage = (type) => {
        const imageData = formData[type];
        if (imageData?.imgSrc) {
            URL.revokeObjectURL(imageData.imgSrc);
            objectUrlsRef.current = objectUrlsRef.current.filter(url => url !== imageData.imgSrc);
        }

        setFormData(prev => ({
            ...prev,
            [type]: null
        }));
    };

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));

        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: "" }));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        let isValid = true;

        if (!formData.title.trim()) {
            newErrors.title = "Title is required";
            isValid = false;
        }

        if (!formData.desc.trim()) {
            newErrors.desc = "Description is required";
            isValid = false;
        }

        if (isNaN(formData.display_order) || formData.display_order < 1) {
            newErrors.display_order = "Display order must be a number greater than 0";
            isValid = false;
        }

        if (!formData.image) {
            newErrors.image = "Web banner image is required";
            isValid = false;
        }

        if (!formData.mobile_image) {
            newErrors.mobile_image = "Mobile banner image is required";
            isValid = false;
        }

        if (!formData.link_suffix.trim()) {
            newErrors.link_suffix = "Link suffix is required";
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = () => {
        if (!validateForm()) return;

        const bannerData = {
            title: formData.title,
            desc: formData.desc,
            display_order: formData.display_order,
            image: formData.image,
            mobile_image: formData.mobile_image,
            link: `https://mesmerizingsilver.com/collections/${formData.link_suffix}`,
            is_active: formData.is_active
        };


        if (combination.includes(formData.link_suffix)) {
            if (AddnewBanner && !isToUpdate) {
                onAddNewBanner(bannerData);
            }

            if (isToUpdate) {
                onUpdateBanner(bannerData)
            }
        }
        else {
            setErrors({
                ...errors,
                link_suffix: (
                    <>
                        <strong>{formData.link_suffix}</strong> is not valid
                    </>
                )
            });

        }

    };

    const renderImagePreview = (imageData, type) => {
        if (!imageData) return null;

        const src = typeof imageData.imgSrc === "string" && !imageData.imgSrc.startsWith('blob:')
            ? `${BASE_URL}/${imageData.imgSrc}`
            : imageData.imgSrc;

        return (
            <div className="border position-relative d-flex justify-content-center mt-2">
                <Button
                    color="danger"
                    size="sm"
                    className="position-absolute rounded-circle p-0"
                    style={{ top: '-5px', right: '-5px', width: '25px', height: '25px' }}
                    onClick={() => handleRemoveImage(type)}
                    aria-label={`Remove ${type} banner`}
                >
                    ×
                </Button>
                <img
                    src={src}
                    width={200}
                    height={200}
                    alt={`${type} banner preview`}
                    className="img-fluid"
                />
            </div>
        );
    };

    const renderImageUploadField = (type, label) => (
        <div className={type === 'image' ? 'w-50' : 'w-50'}>
            <label className="form-label">{label}*</label>
            {errors[type] && <div className="text-danger small mb-2">{errors[type]}</div>}
            <div className="border border-2 border-dashed rounded-3 p-4">
                <div className="text-center">
                    <FiUpload className="mx-auto text-muted" style={{ fontSize: '2.5rem' }} />
                    <div className="mt-3 d-flex justify-content-center">
                        <label
                            htmlFor={`${type}-file-upload`}
                            className="btn btn-link text-primary p-0"
                        >
                            Upload a file
                            <input
                                id={`${type}-file-upload`}
                                name={type}
                                type="file"
                                className="visually-hidden"
                                accept="image/*"
                                onChange={handleImageUpload}
                            />
                        </label>
                    </div>
                    <p className="text-muted small mt-2">PNG, JPG, GIF up to 10MB</p>
                </div>
            </div>
            {renderImagePreview(formData[type], type)}
        </div>
    );

    return (
        <Modal isOpen={true} toggle={toggle} className="bg-white rounded-2 shadow-lg modal-dialog-scrollable modal-view-banner" centered size="lg">
            <ModalHeader toggle={toggle}>
                <h2 className="fs-5 fw-semibold text-dark m-0">
                    {isToUpdate ? 'Update Banner' : 'Upload New Banner'}
                </h2>
            </ModalHeader>
            <ModalBody>
                <div className="bg-white w-100">
                    <div className="p-4">
                        <FormGroup>
                            <label htmlFor="title" className="form-label">
                                Title*
                            </label>
                            <Input
                                type="text"
                                id="title"
                                name="title"
                                placeholder="e.g. Summer Sale 2023"
                                value={formData.title}
                                onChange={handleInputChange}
                                invalid={!!errors.title}
                            />
                            <FormFeedback>{errors.title}</FormFeedback>
                        </FormGroup>

                        <FormGroup className="mb-3">
                            <label htmlFor="desc" className="form-label">
                                Description*
                            </label>
                            <Input
                                type="text"
                                id="desc"
                                name="desc"
                                placeholder="e.g. Get up to 50% off on silver jewelry!"
                                value={formData.desc}
                                onChange={handleInputChange}
                                invalid={!!errors.desc}
                            />
                            <FormFeedback>{errors.desc}</FormFeedback>
                        </FormGroup>

                        <FormGroup className="mb-3">
                            <label htmlFor="display_order" className="form-label">
                                Display Order*
                            </label>
                            <Input
                                type="number"
                                id="display_order"
                                name="display_order"
                                min="1"
                                value={formData.display_order}
                                onChange={handleInputChange}
                                invalid={!!errors.display_order}
                            />
                            <FormFeedback>{errors.display_order}</FormFeedback>
                        </FormGroup>

                        <FormGroup className="mb-3">
                            <label htmlFor="link_suffix" className="form-label">
                                Link Suffix*
                            </label>
                            <div className="input-group">
                                <span className="input-group-text bg-light">
                                    https://mesmerizingsilver.com/collections/
                                </span>
                                <Input
                                    type="text"
                                    id="link_suffix"
                                    name="link_suffix"
                                    placeholder="rings"
                                    list="browsers"
                                    value={formData.link_suffix}
                                    onChange={handleInputChange}
                                    invalid={!!errors.link_suffix}
                                />
                                <datalist id="browsers">

                                    {
                                        combination.map((ele, index) => {
                                            return (
                                                <option key={index} value={ele} />
                                            )
                                        })
                                    }
                                </datalist>
                                <FormFeedback>{errors.link_suffix}</FormFeedback>
                            </div>
                        </FormGroup>

                        <div className="mb-4 d-flex justify-content-between gap-3">
                            {renderImageUploadField('image', 'Web Banner Image')}
                            {renderImageUploadField('mobile_image', 'Mobile Banner Image')}
                        </div>

                        <FormGroup check className="mb-4">
                            <Input
                                id="is_active"
                                name="is_active"
                                type="checkbox"
                                checked={formData.is_active}
                                onChange={handleInputChange}
                            />
                            <label htmlFor="is_active" className="form-check-label ms-2">
                                Set as active banner
                            </label>
                        </FormGroup>

                        <div className="d-flex justify-content-end gap-3">
                            <Button
                                type="button"
                                color="secondary"
                                outline
                                onClick={toggle}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="button"
                                onClick={handleSubmit}
                                color="primary"
                                className="d-flex justify-content-center align-content-center"
                                disabled={loading}
                            >
                                {loading ? (
                                    <Spinner size="sm">Loading...</Spinner>
                                ) : isToUpdate ? 'Update Banner' : 'Upload Banner'}
                            </Button>
                        </div>
                    </div>
                </div>
            </ModalBody>
        </Modal>
    );
};

export default BannerModal;