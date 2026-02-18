"use client"
import { Button, Modal, ModalBody, ModalFooter, ModalHeader, Spinner } from "reactstrap";
import AddCategory from "../../../../components/categoryManagement/AddCategory";
// import AddSubCategory from "../../../../components/categoryManagement/subCategory/AddSubCategory";
// import TabProvider from "../../../../components/TabProvider";
import { useEffect, useState } from "react";
import { useGetApiCall } from "@/hooks/useGetApi";
import { ADMIN_DELETE_CATEGORY, ADMIN_GET_ALL_CATEGORIES } from "@/constant";
import PlaceholderTable from "../../../../Loaders/TableLoaderSkeleton";
import DeleteConfirmationModal from "../../../../components/categoryManagement/DeleteConfirmationModal";
import { useDeleteApiCall } from "@/hooks/useDeleteApi";
import ViewCategoryDetailsModal from "../../../../components/categoryManagement/ViewCategoryDetailsModal";
import CategoryCollectionTable from "../../../../components/categoryManagement/CategoryCollectionTable";
import ViewBanners from "../../../../components/categoryManagement/ViewBanners";

const page = () => {
    const DeleteSuccessmessage = "Category Deleted Successfully"
    const [selectedTitle, setSelectedTitle] = useState("")
    const [SelectedId, setSelectedId] = useState()
    const toggle = () => setSelectedTitle("");
    const { apifunc, data: CategoryList, error, loading } = useGetApiCall(true)
    const { deleteData, data, error: DeleteError, loading: DeleteLoading } = useDeleteApiCall(true, DeleteSuccessmessage, toggle)
    //  get api call for getting single category
    const { apifunc: getUpadtedDataFunc, data: getUpdatedCategory } = useGetApiCall(true)
    const [Categories, setCategories] = useState([])

    // for view Banner
    const [Banners, setBanners] = useState() //
    useEffect(() => {
        // get category list api
        apifunc(ADMIN_GET_ALL_CATEGORIES)
    }, [])

    useEffect(() => {
        if (CategoryList) {
            setCategories(CategoryList);
        }
    }, [CategoryList]);

    // update function
    const UpdateCategory = (id, data) => {
        setSelectedId(id)
        setSelectedTitle("updated_category")
        getUpadtedDataFunc(`${ADMIN_GET_ALL_CATEGORIES}${id}`)
    }


    // delete category
    const DeleteCategory = (id) => {
        setSelectedId(id)
        setSelectedTitle("delete_category")
    }


    // on Category view
    const onView = (id) => {
        setSelectedTitle("view_category")
        getUpadtedDataFunc(`${ADMIN_GET_ALL_CATEGORIES}${id}`)
    }



    const Popups = [
        {
            title: "delete_category",
            comp: <DeleteConfirmationModal
                toggle={toggle}
                loading={DeleteLoading}
                handleDelete={async () => {
                    let isDeleteSuccess = await deleteData(`${ADMIN_DELETE_CATEGORY}${SelectedId}/delete/`)
                    if (isDeleteSuccess) {
                        setCategories((arr) => {
                            return arr.filter((ele) => {
                                return ele?.id !== SelectedId
                            })
                        })
                    }
                }}
                categoryName={Categories.find((ele) => ele?.id === SelectedId)?.name}
            />
        },
        {
            title: "updated_category",
            comp: <AddCategory
                toggle={toggle}
                initialData={getUpdatedCategory}
                isToUpdate={true}
                selectedId={SelectedId}
                UpdateCategory={(updatedData) => {
                    setCategories((arr) => {
                        return arr.map((ele) => {
                            if (ele?.id === updatedData?.id) {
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
            title: "add_category",
            comp: <AddCategory
                toggle={toggle}
                AddCategory={(newData) => {
                    // dynamic update
                    let newCategories = [...Categories]
                    newCategories.push(newData)
                    setCategories(newCategories)
                }}

            />
        },
        {
            title: "view_category",
            comp: <ViewCategoryDetailsModal toggle={toggle}
                categoryData={getUpdatedCategory} />
        },
        {
            title: "view_banners",
            comp: <ViewBanners categoryData={Banners} toggle={toggle} />
        }
    ]


    const ReturnPopuos = (title) => {
        let component = Popups.find((item) => {
            return item.title === title
        })

        if (!component) {
            return <></>
        }
        else {
            return component.comp
        }
    }


    return (
        <div className='mt-4'>
            <div className="d-flex justify-content-between container-fluid">
                <h3>Category Management</h3>
                <Button color="primary" size="lg" type="button" onClick={() => {
                    setSelectedTitle("add_category")
                }} className="rounded btn-solid">
                    Add Category
                </Button>


            </div>
            {/* <TabProvider tabs={tabData} /> */}
            {
                loading ? <PlaceholderTable /> :
                    < CategoryCollectionTable
                        type={"Category"}
                        data={Categories}
                        UpdateCategory={UpdateCategory}
                        DeleteCategory={DeleteCategory}
                        ViewCategory={onView}
                        viewBanner={(id, data) => {
                            setBanners(data)
                            setSelectedTitle("view_banners")
                        }}
                    />
            }
            {/*  add Category model popup and other popups */}

            {
                ReturnPopuos(selectedTitle)
            }


        </div>
    )
}
export default page
