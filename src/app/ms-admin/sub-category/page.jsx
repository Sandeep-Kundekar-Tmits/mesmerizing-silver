
"use client"
import { useGetApiCall } from "@/hooks/useGetApi"
import PlaceholderTable from "../../../../Loaders/TableLoaderSkeleton"
import CategoryCollectionTable from "../../../../components/categoryManagement/SubCategoryCollectionTable"
import { useEffect, useState } from "react"
import { ADMIN_GET_SUBCATEGORY } from "@/constant"
import { Button } from "reactstrap"
import AddSubCategory from "../../../../components/categoryManagement/subCategory/AddSubCategory"
import ViewSubCategory from "../../../../components/categoryManagement/subCategory/ViewSubCategory"
import DeleteConfirmationModal from "../../../../components/categoryManagement/DeleteConfirmationModal"
import { useDeleteApiCall } from "@/hooks/useDeleteApi"
import SubCategoryCollectionTable from "../../../../components/categoryManagement/SubCategoryCollectionTable"

const page = () => {
    // get api for getting subcategory list
    const { apifunc, data: sub_CategoryList, error, loading } = useGetApiCall(true)
    // get api for getting the particular subcategry
    const { apifunc: getSelectedSubCategory, data: subCategory } = useGetApiCall(true)

    const [subCategories, setSubCategories] = useState([])
    const [selectedId, setSelectId] = useState(null)
    const [SelectedTitle, setSelectedTitle] = useState("")
    const toggle = () => setSelectedTitle("")



    // delete api for deleting particular subCategory
    const { deleteData, loading: deleteLoading } = useDeleteApiCall(true, "Sub Category deleted successfully", toggle)
    const components = [
        {
            title: "add_subcategory",
            comp: <AddSubCategory toggle={toggle} updateOriginalData={(data) => {
                let newData = {
                    id: data?.id,
                    name: data?.name,
                    slug: data?.slug,
                    categories: []
                }
                setSubCategories([...subCategories, newData])
            }} />
        },
        {
            title: "update_subcategory",
            comp: <AddSubCategory
                toggle={toggle}
                initialData={subCategory}
                isupdate={true}
                updateId={selectedId}
                updateUpdatedData={(data) => {
                    let updatedData = {
                        id: data?.id,
                        name: data?.name,
                        slug: data?.slug,
                        categories: []
                    }

                    setSubCategories((arr) => {
                        return arr.map((ele) => {
                            if (ele?.id === data?.id) {
                                return {
                                    ...updatedData
                                }
                            }
                            else {
                                return {
                                    ...ele
                                }
                            }
                        })
                    })
                }} />
        },
        {
            title: "view_subcategory",
            comp: <ViewSubCategory
                formData={subCategory}
                toggle={toggle} />
        },
        {
            title: "delete_subcategory",
            comp: <DeleteConfirmationModal
                toggle={toggle}
                categoryName={subCategory?.name}
                loading={deleteLoading}
                handleDelete={async () => {
                    let isDeleted = await deleteData(`${ADMIN_GET_SUBCATEGORY}${selectedId}/delete/`)
                    if (isDeleted) {
                        setSubCategories((arr) => {
                            return arr.filter((sc) => {
                                return sc.id !== selectedId
                            })
                        })
                    }
                }} />
        }

    ]

    const ReturnModel = (title) => {
        let component = components.find((ele) => ele.title === title)
        if (!component) {
            return <></>
        }

        return component.comp
    }

    useEffect(() => {
        apifunc(ADMIN_GET_SUBCATEGORY)
    }, [])


    useEffect(() => {
        if (sub_CategoryList) {
            setSubCategories(sub_CategoryList)
        }
    }, [sub_CategoryList])



    //    update category
    const updatedSubCategory = (id) => {
        setSelectId(id)
        // api call
        getSelectedSubCategory(`${ADMIN_GET_SUBCATEGORY}${id}`)
        setSelectedTitle("update_subcategory")
    }

    //  on view subcategory
    const ViewSubCategoryFunc = (id) => {
        // api call
        setSelectId(id)
        getSelectedSubCategory(`${ADMIN_GET_SUBCATEGORY}${id}`)
        setSelectedTitle("view_subcategory")
    }

    //  on delete subcategory
    const deleteSubcategory = (id) => {
        setSelectId(id)
        getSelectedSubCategory(`${ADMIN_GET_SUBCATEGORY}${id}`)
        setSelectedTitle("delete_subcategory")
    }
    return (

        <div className='mt-4'>
            <div className="d-flex justify-content-between container-fluid">
                <h3>Sub Category Management</h3>
                <Button color="primary" size="lg" type="button" onClick={() => {
                    setSelectedTitle("add_subcategory")
                }} className="rounded btn-solid">
                    Add Sub Category
                </Button>


                {/*  add sub Category model popup and other popups */}


                {
                    ReturnModel(SelectedTitle)
                }
            </div>
            {/* <TabProvider tabs={tabData} /> */}
            {
                loading ? <PlaceholderTable /> :
                    < SubCategoryCollectionTable
                        data={subCategories}
                        UpdateCategory={updatedSubCategory}
                        DeleteCategory={deleteSubcategory}
                        ViewCategory={ViewSubCategoryFunc}
                    />
            }


        </div>
    )
}
export default page