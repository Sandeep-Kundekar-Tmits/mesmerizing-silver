import { useState } from "react"
import { Button, FormFeedback, FormGroup, FormText, Input, Modal, ModalBody, ModalFooter, ModalHeader, Spinner } from "reactstrap"
import Select from 'react-select';
const AddAge = ({ intialData = {}, isToUpdate = false, toggle, submitAge, loading, selectList, updateAge, isToDelete = false, DeleteAge }) => {
    const [formdata, setFormdata] = useState({
        id: null,
        name: "",
        startAge: 0,
        endAge: null,
        display_order: null,
    })
    const [selectedValue, setSelectedValue] = useState()

    const [errors, setErrors] = useState({})

    const handelChange = (e) => {
        const { name, value } = e.target
        setFormdata({
            ...formdata,
            [name]: value
        })
    }
    const onSubmit = () => {
        const newErrors = {}
        if (!formdata.name) newErrors.name = "name is required"
        if (!formdata.endAge) newErrors.endAge = "endAge is required"
        if (!formdata.startAge) newErrors.startAge = "startAge is required"
        if (formdata.startAge > formdata.endAge) {
            newErrors.Age = "startAge can't be greater then end End"
        }
        if ((isToDelete || isToUpdate) && !selectedValue) {
            newErrors.option = "Select option can't be empty"
        }
        if (!formdata.display_order) newErrors.display_order = "display order is required"
        setErrors(newErrors)

        if (intialData && isToUpdate) {
            //  update api call
            if (Object.keys(newErrors).length <= 0) {
                updateAge({
                    id: formdata.id,
                    name: formdata.name,
                    age_range: `${formdata.startAge}-${formdata.endAge} years`,
                    display_order: formdata.display_order,
                    created_by: 1
                })
            }

        }
        else if (isToDelete) {
            if (!newErrors.option) {
                DeleteAge(formdata?.id)
            }

        }
        else {
            if (Object.keys(newErrors).length <= 0) {
                //  api call funtion
                submitAge({
                    name: formdata.name,
                    age_range: `${formdata.startAge}-${formdata.endAge} years`,
                    display_order: formdata.display_order,
                    created_by: 1
                })
            }
        }


    }

    const selectOnChange = (value) => {
        setSelectedValue(value)
        let age = value?.value.split(" ")[0].split("-")
        let start_age = age[0];
        let end_age = age[1];
        let name = value?.name;
        let display_order = value?.display_order
        setFormdata({
            ...formdata,
            id: value?.id,
            name: name,
            startAge: start_age,
            endAge: end_age,
            display_order: display_order
        })

    }

    return (
        <Modal isOpen={true} backdrop={false} toggle={toggle} centered>
            <div className="shadow p-3 rounded">
                <ModalHeader tag="h3" toggle={toggle} className="">{isToUpdate ? "Update Age Range" : isToDelete ? "Add Age Range" : " Delete Age"} </ModalHeader>
                <ModalBody>
                    <div className="mt-3">
                        {
                            (isToUpdate || isToDelete) && <>
                            <Select
                                name="age"
                                value={selectedValue}
                                options={selectList}
                                onChange={selectOnChange}
                                classNamePrefix="select"
                                placeholder="Select age groups to update..."
                            />
                            <small className="text-danger fw-bold">{errors?.option}</small>
                            </>
                        }
                    </div>

                    <div>
                        {
                            !isToDelete && <div>
                                <FormGroup>
                                    <Input type="text" className="mt-3" placeholder="Name Eg:Kids" name="name" value={formdata?.name} onChange={handelChange} invalid={!!errors.name} />
                                    <FormFeedback>{errors?.name}</FormFeedback>
                                </FormGroup>


                                <div className="d-flex justify-content-between g-2">
                                    <FormGroup>
                                        <Input type="number" className="mt-2" placeholder="From Age " name="startAge" value={formdata?.startAge} onChange={handelChange} invalid={!!errors.startAge} />
                                        <FormFeedback>{errors?.startAge}</FormFeedback>
                                    </FormGroup>
                                    <FormGroup>
                                        <Input type="number" className="mt-2" style={{ marginLeft: "5px" }} name="endAge" placeholder="To Age" value={formdata?.endAge} onChange={handelChange} invalid={!!errors.endAge} />
                                        <FormFeedback>{errors?.endAge}</FormFeedback>
                                    </FormGroup>
                                </div>
                                <FormText className='text-muted'>should of 9-10 years this formate</FormText>
                                <FormGroup>
                                    <Input type="number" className="mt-2" placeholder="display order" name="display_order" value={formdata?.display_order} onChange={handelChange} invalid={!!errors.display_order} />
                                    <FormFeedback>{errors?.display_order}</FormFeedback>
                                </FormGroup>
                                <div>  {
                                    errors?.Age && <small className="text-danger">{errors.Age}</small>
                                }</div>
                            </div>
                        }


                        <div className="d-flex">
                            <Button className={`mt-2 ${isToDelete ? "bg-danger" : "bg-primary"}  rounded d-flex justify-content-center align-content-center `} onClick={onSubmit}>
                                {
                                    loading ?
                                        <Spinner>
                                            Loading...
                                        </Spinner> : isToUpdate ? "Update" : isToDelete ? "Delete" : "Save"
                                }</Button>
                            <Button className="mt-2 btn-primary rounded" onClick={toggle} style={{ marginLeft: "6px" }}>cancel</Button>
                        </div>
                    </div>
                </ModalBody>
                <ModalFooter></ModalFooter>
            </div>
        </Modal>
    )
}


export default AddAge