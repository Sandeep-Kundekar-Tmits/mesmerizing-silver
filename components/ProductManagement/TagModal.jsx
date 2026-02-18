import { useEffect, useState } from "react"
import { Button, FormFeedback, FormGroup, Input, Label, Modal, ModalBody, ModalFooter, ModalHeader, Spinner } from "reactstrap"
import Select from 'react-select';
import { useGetApiCall } from "@/hooks/useGetApi";
import { ADMIN_GET_ALL_TAGS } from "@/constant";
const TagModal = ({ loading, toggle, SaveNewTag, updateTag, DeleteTag, isDelete = false, isUpdate = false, TagOptions }) => {

    const [tag, setTag] = useState("")
    const [errors, setErrors] = useState({})
    const [TagDropdownValue, setTagDropdonwValue] = useState(null)

    const onDropdownChange = (select) => {
        setTagDropdonwValue(select)
        setTag(select?.value)
    }
    const onSaveTag = () => {
        let newErrors = {}
        if (!tag) {
            newErrors.tag = "Tag is required"
        }
        if ((isDelete || isUpdate) && !TagDropdownValue) {
            newErrors.TagDropdownValue = "select the tag to update or Update"
        }
        setErrors(newErrors)

        if (isUpdate) {
            // 
            if (!errors.tag && !errors.TagDropdownValue && TagDropdownValue?.id) {
                updateTag(TagDropdownValue?.id, tag)
            }
        }
        else if (isDelete) {
            // 
            if (!errors.tag && !errors.TagDropdownValue && TagDropdownValue?.id) {
                DeleteTag(TagDropdownValue?.id)
            }
        }
        else {
            if (!errors.tag && tag) {
                //  from this we are calling api
                SaveNewTag(tag)
            }
        }
    }
    return (
        <Modal isOpen={true} centered backdrop={true} toggle={toggle}>
            <ModalHeader toggle={toggle}>
                <h3>{isUpdate ? 'Update Tag' : isDelete ? "Delete Tag" : "Add New Tag"}</h3>
            </ModalHeader>
            <ModalBody className="p-3">
                {

                    (isUpdate || isDelete) &&
                    <div>
                        <Label for="tags" className='font-weight-bold'>Select Tag to Update</Label>
                        <Select
                            name="tags"
                            options={TagOptions}
                            value={TagDropdownValue}
                            onChange={onDropdownChange}
                            className="basic-multi-select w-100"
                            classNamePrefix="select"
                            placeholder="Select tag to delete"
                        />
                        <small className="fw-bold text-danger">{errors?.TagDropdownValue}</small>
                    </div>
                }
                <div className='mt-2'>
                    <FormGroup>
                        <Label for="tags" className='font-weight-bold'>Tag :</Label>
                        <Input
                            type="text"
                            name="tag"
                            value={tag}
                            id="Tag"
                            className=''
                            placeholder="eg. Fashion "
                            invalid={!!errors?.tag}
                            onChange={(e) => {
                                setTag(e.target.value)
                            }}
                        />
                        <FormFeedback>{errors?.tag}</FormFeedback>
                    </FormGroup>
                </div>

                <div className="d-flex mt-2">
                    <Button
                        color={isDelete ? "danger" : "primary"}
                        size="sm"
                        className='rounded shadow d-flex justify-content-center align-items-center ' onClick={onSaveTag}>
                        {
                            loading ? <Spinner>
                                Loading...
                            </Spinner> : isUpdate ? "Update" : isDelete ? "Delete" : "Save"
                        }
                    </Button>
                    <Button
                        color="danger"
                        size="sm"
                        className='rounded shadow d-flex justify-content-center align-items-center ' style={{ marginLeft: "8px" }} onClick={toggle}>
                        Cancel
                    </Button>
                </div>
            </ModalBody>

        </Modal>
    )
}
export default TagModal