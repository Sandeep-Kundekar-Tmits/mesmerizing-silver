import { ADMIN_ADD_NEW_TAGE, ADMIN_GET_ALL_TAGS } from '@/constant';
import { useGetApiCall } from '@/hooks/useGetApi';
import { usePostApiCall } from '@/hooks/usePostApi';
import useToaster from '@/hooks/useToaster';
import { useEffect, useState } from 'react';
import Select from 'react-select';
import { Button, Card, CardBody, CardHeader, Col, FormFeedback, FormGroup, FormText, Input, Label, Row, Spinner } from "reactstrap"
import TagModal from '../TagModal';
import { useDeleteApiCall } from '@/hooks/useDeleteApi';
import { usePutApi } from '@/hooks/usePutApi';
const ProductBasicInfo = ({ formData, handleChange, handleSelectChange, errors }) => {
    const TagSuccessMessage = "Tage added Successfully"
    const TagUpdateMessage = "Tag updated Successfully"
    const TagDeleteMessage = "Tag Deleted Successfully"
    const { error } = useToaster()
    const [seletectTitle, setSelectedTitle] = useState("")
    const toggle = () => setSelectedTitle("")
    const [tagOptions, settagOptions] = useState([])

    // api call
    const { postData: AddNewTagFunc, loading: addTagLoading, data: addTagData } = usePostApiCall(true, TagSuccessMessage, toggle)
    // get all tags api
    const { apifunc, data } = useGetApiCall(true)

    // update tag api
    const { putData: UpdateTageFunc, loading: updateTagLoading, data: updatedTag } = usePutApi(true, TagUpdateMessage, toggle)
    // delete tag api

    const { deleteData: DeleteTagFunc, loading: deleteTagLoading } = useDeleteApiCall(true, TagDeleteMessage, toggle)

    useEffect(() => {
        // calling get app tages api
        apifunc(ADMIN_GET_ALL_TAGS)
    }, [addTagData])


    // storing the tags in to an array
    useEffect(() => {
        const tagOptions = data?.map(tag => ({ value: tag.name, label: tag.name, id: tag.id }));
        settagOptions(tagOptions)
    }, [data])
    // calling the save tag api
    const onSaveTag = (tag) => {

        if (tagOptions.some((ele) => ele.value === tag)) {
            error("Tag Already present")
            return
        }
        AddNewTagFunc(ADMIN_ADD_NEW_TAGE, { name: tag },)
    }



    // updateb tag function

    const UpdateTag = async (id, tag) => {
        if (tagOptions.some((ele) => ele.value === tag)) {
            error("Tag Already present")
            return
        }
        let updatedata = await UpdateTageFunc(`${ADMIN_GET_ALL_TAGS}${id}/update/`, { name: tag })
        if (updatedata) {
            settagOptions((arr) => arr.map((ele) => {
                if (ele?.id === id) {
                    return { ...ele, value: tag, label: tag, id: id }
                }
                else {
                    return { ...ele }
                }
            }))
        }
    }

    // delete Tag function
    const DeleteTag = async (id) => {
        let isUpadet = await DeleteTagFunc(`${ADMIN_GET_ALL_TAGS}${id}/delete/`)
        if (isUpadet) {
            settagOptions((arr) => {
                return arr.filter((ele) => ele?.id !== id)
            })
        }
    }

    const Components = [
        {
            title: "add_tag",
            comp: <TagModal
                toggle={toggle}
                SaveNewTag={onSaveTag}
                loading={addTagLoading} />
        },
        {
            title: "update_tag",
            comp: <TagModal
                toggle={toggle}
                isUpdate={true}
                TagOptions={tagOptions}
                loading={updateTagLoading}
                updateTag={UpdateTag} />
        },
        {
            title: "delete_tag",
            comp: <TagModal
                toggle={toggle}
                isDelete={true}
                TagOptions={tagOptions}
                loading={deleteTagLoading}
                DeleteTag={DeleteTag}
            />
        }
    ]


    const ReturnComponent = (title) => {
        let component = Components.find(ele => ele.title === title)
        if (!component) {
            return <></>
        }

        return component.comp
    }
    return (
        <Card className='mb-4 border-0 '>
            <CardHeader className='bg-light'>
                <h5 className='mb-0'>Basic Information</h5>
            </CardHeader>
            <CardBody>
                <FormGroup>
                    <Label for="name" className='font-weight-bold'>Product Name *</Label>
                    <Input
                        type="text"
                        name="name"
                        id="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className='form-control'
                        placeholder="Enter product name"
                        invalid={!!errors?.name}
                    />
                    <FormFeedback>{errors?.name}</FormFeedback>
                </FormGroup>

                <FormGroup>
                    <Label for="slug" className='font-weight-bold'>Slug *</Label>
                    <Input
                        type="text"
                        name="slug"
                        id="slug"
                        value={formData.slug}
                        // onChange={handleChange}
                        required
                        placeholder="product-url-identifier"
                        invalid={!!errors?.slug}
                    />
                    <FormFeedback>{errors?.slug}</FormFeedback>
                    <FormText className='text-muted'>Unique URL identifier for the product</FormText>
                </FormGroup>

                <FormGroup>
                    <Label for="description" className='font-weight-bold'>Description</Label>
                    <Input
                        type="textarea"
                        name="description"
                        id="description"
                        value={formData.description}
                        onChange={handleChange}
                        rows={5}
                        className='form-control'
                        placeholder="Detailed product description..."
                    />
                </FormGroup>

                <FormGroup>
                    <Label for="highlight" className='font-weight-bold'>Highlight Features</Label>
                    <Input
                        type="textarea"
                        name="highlight"
                        id="highlight"
                        value={formData.highlight}
                        onChange={handleChange}
                        rows={3}
                        placeholder="• Feature 1\n• Feature 2\n• Feature 3"
                    />
                    <FormText className='text-muted'>Key features to highlight (one per line)</FormText>
                </FormGroup>

                <Row>
                    <Col md={12}>
                        <FormGroup>
                            <Label for="keywords" className='font-weight-bold'>Keywords</Label>
                            <Input
                                type="text"
                                name="keywords"
                                id="keywords"
                                value={formData.keywords}
                                onChange={handleChange}
                                placeholder="keyword1, keyword2, keyword3"
                            />
                            <FormText className='text-muted'>Comma separated keywords for SEO</FormText>
                        </FormGroup>
                    </Col>
                    <Col md={12}>
                        <FormGroup>
                            <Label for="tags" className='font-weight-bold'>Tags</Label>
                            <Select
                                isMulti
                                name="tags"
                                options={tagOptions}
                                value={formData.tags}
                                onChange={(selected) => handleSelectChange('tags', selected)}
                                className="basic-multi-select w-100"
                                classNamePrefix="select"
                                placeholder="Select tags..."
                            />
                            <small className='text-danger fw-bold'>{errors?.tags}</small>
                            <div className="d-flex mt-3  align-items-center">
                                <Button
                                    color="primary"
                                    size="sm"
                                    className='rounded shadow '
                                    style={{ marginRight: "12px" }}
                                    onClick={() => {
                                        setSelectedTitle("add_tag")
                                    }}
                                >
                                    + Add Tag
                                </Button>

                                <Button
                                    color="primary"
                                    size="sm"
                                    className='rounded shadow '
                                    style={{ marginRight: "12px" }}
                                    onClick={() => {
                                        setSelectedTitle("update_tag")
                                    }}
                                >
                                    Update
                                </Button>

                                <Button
                                    color="danger"
                                    size="sm"
                                    className='rounded shadow '
                                    style={{ marginRight: "12px" }}
                                    onClick={() => {
                                        setSelectedTitle("delete_tag")
                                    }}
                                >
                                    Delete
                                </Button>


                                {
                                    ReturnComponent(seletectTitle)
                                }


                            </div>

                        </FormGroup>
                    </Col>
                </Row>
            </CardBody>
        </Card>
    )
}

export default ProductBasicInfo