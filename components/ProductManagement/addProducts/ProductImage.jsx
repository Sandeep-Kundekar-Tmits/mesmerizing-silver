import { ADMIN_DELETE_PRODUCT_IMG, BASE_URL } from "@/constant"
import { useEffect, useState } from "react"
import { MdDelete } from "react-icons/md"
import { Button, Card, CardBody, CardHeader, FormFeedback, FormGroup, FormText, Input, Label } from "reactstrap"
import ImageDeleteConfirmation from "../ImageDeleteConfirmation"
import { useDeleteApiCall } from "@/hooks/useDeleteApi"

const ProductImages = ({ handleImageChange, formData, errors, updateNewImages, ProductId = null }) => {

    const [newImages, setNewImage] = useState([])
    const [updateformData, setUpdateformData] = useState({
        ...formData?.images || []
    })

    useEffect(() => {
        setUpdateformData(formData?.images)
    }, [formData?.images])
    const UpdateNewImag = (e) => {
        const files = Array.from(e.target.files);
        setNewImage([...files])
        updateNewImages(files)
    }

    const handleRemoveNewImg = (ImgIndex) => {
        let filteredImages = newImages.filter((data, index) => {
            return index !== ImgIndex
        })
        setNewImage(filteredImages)
        updateNewImages(filteredImages)
    }

    //    delete product

    //  defining the delete product Images
    const { deleteData: DeleteImage, data: DeleteProductResponse, loading: DeleteProductLoading } = useDeleteApiCall(true, "Product Image Deleted Successfully")
    const [IsShowDeletePopup, setIsShowDeletePopup] = useState(false)
    const [selectedProductInfo, setSelectedProductInfo] = useState(null)

    const handleRemoveImage = async (info) => {
        setSelectedProductInfo(info)
        setIsShowDeletePopup(true)
    }

    const ConfirmDelete = async (deleteId) => {
        let IsProductImageDeleted = await DeleteImage(`${ADMIN_DELETE_PRODUCT_IMG}/${deleteId}/${ProductId}/delete/`)
        if (IsProductImageDeleted) {
            setUpdateformData(IsProductImageDeleted?.data)
            setIsShowDeletePopup(false)
        }
    }
    const handleRemoveItem = (indexToRemove) => {
        setUpdateformData(currentArray =>
            currentArray.filter((_, index) => index !== indexToRemove)
        );
    }
    return (
        <Card className='mb-0 border-0  pb-0'>
            <CardHeader className='bg-light'>
                <h5 className='mb-0'>Images</h5>
            </CardHeader>
            <CardBody>
                <FormGroup>
                    <Label for="images" className='font-weight-bold'>Upload Product Images</Label>
                    <div className="custom-file">
                        <Input
                            type="file"
                            name="images"
                            id="images"
                            multiple
                            onChange={formData?.images.length < 1 ? handleImageChange : UpdateNewImag}
                            // onChange={handleImageChange }
                            accept="image/*"
                            className="custom-file-input"
                            invalid={!!errors?.images}
                        />
                        <Label for="images" className="custom-file-label">
                            Choose files...
                        </Label>
                    </div>
                    <small className="text-danger d-block fw-bolder">{errors?.images}</small>
                    <FormText className='text-muted'>Upload high-quality product images</FormText>
                </FormGroup>


                {/* new uploaded Images */}

                {newImages?.length > 0 && (
                    <div className="mt-3">
                        <h6 className='font-weight-bold'>New Uploaded Product Images:</h6>
                        <div className="d-flex flex-wrap">
                            {newImages?.map((src, index) => (
                                <div key={index} className="position-relative m-1">
                                    <img
                                        src={URL.createObjectURL(src)}
                                        alt={`Preview ${index}`}
                                        className="img-thumbnail"
                                        style={{ width: '180px', height: '180px', objectFit: 'cover' }}
                                    />
                                    <Button
                                        color="danger"
                                        size="sm"
                                        className="position-absolute rounded-circle p-1 d-flex justify-content-center align-items-center"
                                        style={{ top: '-5px', right: '-5px', width: '25px', height: '25px' }}
                                        onClick={() => handleRemoveNewImg(index)}
                                    >
                                        <MdDelete style={{ width: "20px", height: "20px" }} />
                                    </Button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/*  uploaded Images */}
                {formData?.images.length > 0 && (
                    <div className="mt-3">
                        <h6 className='font-weight-bold'>Uploaded Product Images:</h6>
                        <div className="d-flex flex-wrap">
                            {updateformData?.map((src, index) => {
                                // Determine the image source
                                let imageSrc = ''; // Always initialize with a fallback
                                let notValidToDelete = false
                                if (src) { // Only proceed if src exists
                                    if (src instanceof Blob || src instanceof File) {
                                        // Handle Blob/File objects
                                        imageSrc = URL.createObjectURL(src);
                                        notValidToDelete = true
                                    }
                                    else if (typeof src === 'object') {
                                        // Handle object cases
                                        if (typeof src.image === 'string') {
                                            imageSrc = `${BASE_URL}/${src.image}`;
                                            let notValidToDelete = false
                                        }
                                        else if (typeof src.name === 'string') {
                                            imageSrc = `${BASE_URL}/${src.name}`;
                                            let notValidToDelete = false
                                        }
                                    }
                                    else if (typeof src === 'string') {
                                        // Handle plain string paths
                                        imageSrc = `${BASE_URL}/${src}`;
                                    }

                                }
                                return (
                                    <div key={index} className="position-relative m-1">
                                        <img
                                            src={imageSrc}
                                            alt={`Preview ${index}`}
                                            className="img-thumbnail"
                                            style={{ width: '180px', height: '180px', objectFit: 'cover' }}
                                        />
                                        <Button
                                            color="danger"
                                            size="sm"
                                            className="position-absolute rounded-circle p-1 d-flex justify-content-center align-items-center"
                                            style={{ top: '-5px', right: '-5px', width: '25px', height: '25px' }}
                                            onClick={() => notValidToDelete ? handleRemoveItem(index): handleRemoveImage(src)}
                                        >
                                            <MdDelete style={{ width: "20px", height: "20px" }} />
                                        </Button>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </CardBody>

            {/* delete product image */}
            {IsShowDeletePopup &&
                <ImageDeleteConfirmation
                    ProductInfo={selectedProductInfo}
                    toggle={() => setIsShowDeletePopup(false)}
                    Delete={ConfirmDelete}
                    loading={DeleteProductLoading} />
            }
        </Card>
    )
}
export default ProductImages