import { Button, Card, CardBody, CardHeader, FormGroup, Input, Label } from "reactstrap"
import Select from 'react-select';
import { useEffect, useState } from "react";
import AddAge from "./AddAge";
import { usePostApiCall } from "@/hooks/usePostApi";
import { ADMIN_CREATE_AGE, ADMIN_GET_ALL_AGES } from "@/constant";
import { useGetApiCall } from "@/hooks/useGetApi";
import { usePutApi } from "@/hooks/usePutApi";
import { useDeleteApiCall } from "@/hooks/useDeleteApi";
const ProductTarget = ({ formData, handleSelectChange, genderOptions, errors }) => {
    const AgeSuccessMessage = "Age Added Successfully"
    const AgeUpdateSuccssMessage = "Age updated Successfully"
    const AgeDeletedSuccessMessage = "Age Deleted Successfully"
    const [selectTitle, setSelectedTitle] = useState("")
    const [AddedAge, setAddedAge] = useState(null)
    const [AgeDropdown, setAgeDropdown] = useState([])
    const Toggle = () => setSelectedTitle("")
    // add age api call
    const { postData: AddAgeFunc, data: AddedAgeData, loading: addAgeLoading } = usePostApiCall(true, AgeSuccessMessage, Toggle)
    // get all ages api
    const { apifunc: getAllAges, data: AllAges } = useGetApiCall(true)

    // update age api
    const { putData: UpdateAgeFunc, data: UpadateAgeData, loading: UpdateAgeLoading } = usePutApi(true, AgeUpdateSuccssMessage, Toggle)
    // Delete Age api

    const { deleteData: DeleteAgefunc, loading: DeleteAgeLoading } = useDeleteApiCall(true, AgeDeletedSuccessMessage, Toggle)

    //  update age 
    const DeleteAge = async (id) => {
        let isDelete = await DeleteAgefunc(`${ADMIN_GET_ALL_AGES}${id}/delete/`)
        if (isDelete) {
            setAgeDropdown(arr => {
                return arr.filter((ele) => {
                    return ele?.id !== id
                })
            })
            setAddedAge(data)
        }

    }
    // updated Age
    const UpdateAge = (data) => {
        UpdateAgeFunc(`${ADMIN_GET_ALL_AGES}${data?.id}/update/`, data)
        setAddedAge(data)
    }

    // add age
    const SubmitData = (data) => {
        // calling api to add new Ages
        AddAgeFunc(ADMIN_CREATE_AGE, data)
        setAddedAge(data)
    }

    useEffect(() => {
            getAllAges(ADMIN_GET_ALL_AGES)
        // when we creat any new Age that time we will call get all ages api
    }, [AddedAge])



    useEffect(() => {
        if (AllAges) {
            let newAge = AllAges.map((ele) => {
                return {
                    label: ele?.age_range,
                    value: ele?.age_range,
                    id: ele?.id,
                    name: ele?.name,
                    display_order: ele?.display_order
                }
            })
            setAgeDropdown(newAge)
        }

    }, [AllAges])


    const Component = [
        {
            title: "add_age",
            comp: <AddAge
                toggle={Toggle}
                submitAge={SubmitData}
                loading={addAgeLoading} />
        },
        {
            title: "update_age",
            comp: <AddAge
                toggle={Toggle}
                isToUpdate={true}
                intialData={{}}
                updateAge={UpdateAge}
                loading={UpdateAgeLoading}
                selectList={AgeDropdown}
            />
        },
        {
            title: "delete_age",
            comp: <AddAge
                toggle={Toggle}
                selectList={AgeDropdown}
                DeleteAge={DeleteAge}
                loading={DeleteAgeLoading}
                isToDelete={true} />
        }
    ]


    const ReturnComponent = (title) => {
        let comp = Component.find((ele) => ele.title === title)
        if (!comp) {
            return <></>
        }

        return comp.comp
    }



    return (
        <Card className='mb-4 border-0 '>
            <CardHeader className='bg-light'>
                <h5 className='mb-0'>Target Audience</h5>
            </CardHeader>
            <CardBody>
                <FormGroup>
                    <Label for="age">Age Group</Label>
                    <Select
                        isMulti
                        name="age"
                        options={AgeDropdown}
                        value={formData.age}
                        onChange={(selected) => {
                            handleSelectChange('age', selected)
                        }}
                        className="basic-multi-select"
                        classNamePrefix="select"
                        placeholder="Select age groups..."
                    />
                    <small className="fw-bold text-danger">{errors?.age}</small>
                    <div className=" w-100">
                        <Button className="rounded bg-primary mt-2" size="sm" onClick={() => {
                            setSelectedTitle("add_age")
                        }} > Add Age</Button>

                        <Button className="rounded bg-primary mt-2" style={{ marginLeft: "6px" }} size="sm" onClick={() => {
                            setSelectedTitle("update_age")
                        }} >Update Age</Button>

                        <Button className="rounded bg-danger mt-2" style={{ marginLeft: "6px" }} size="sm" onClick={() => {
                            setSelectedTitle("delete_age")
                        }} >Delete Age</Button>


                        {
                            ReturnComponent(selectTitle)
                        }

                    </div>
                </FormGroup>

                <FormGroup className='mt-3'>
                    <Label for="for_gender">Gender</Label>
                    <Select
                        name="for_gender"
                        options={genderOptions}
                        value={genderOptions.find(opt => opt.value === formData.for_gender)}
                        onChange={(selected) => handleSelectChange('for_gender', selected?.value)}
                        className="basic-select"
                        classNamePrefix="select"
                        isClearable
                        placeholder="Select gender..."
                    />
                </FormGroup>
            </CardBody>
        </Card >
    )
}
export default ProductTarget