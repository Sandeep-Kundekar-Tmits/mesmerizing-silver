"use client"
import { Button, Container } from "reactstrap"
import HomeCatagoryFeatured from "../../../../components/AdmiHomePage/HomeCatagoryFeatured"
import { FiPlus } from "react-icons/fi"
import AddCategoryFeaturedProductPopup from "../../../../components/CategoryFeaturedProduct/AddCategoryFeaturedProductPopup"
import { useEffect, useState } from "react"
import { usePostApiCall } from "@/hooks/usePostApi"
import { ADMIN_DELETE_FEATURED_CATEGORY, GET_HOME_FEATURED_PRODUCTS } from "@/constant"
import DeleteConfirmationModal from "../../../../components/categoryManagement/DeleteConfirmationModal"
import useToaster from "@/hooks/useToaster"

const Page = () => {
    const { success } = useToaster()
    // get home featured category list api call 
    const { postData: getAllFeaturedCategoryProducts, loading: featuredCategoryLoading, data: FeaturedCategoryProducts } = usePostApiCall(true)
    //  defining the delete category featured api
    const { postData: DeleteCategory, loading: DeleteCategoryLoading } = usePostApiCall(true)
    // states
    const [CategoryFeatured, setCategoryFeatured] = useState([])
    const [selectedTitle, setSelectedTitle] = useState("")
    const [SelectedCategoryInfo, setSelectedCategoryInfo] = useState()
    const toggle = () => setSelectedTitle(!selectedTitle)
    // for opening the popup
    const DeleteEnteirCategory = async (categoryData) => {
        setSelectedTitle("delete_Category")
        setSelectedCategoryInfo(categoryData)
    }

    //  Delete perticular category product popup open
    const DeleteParticularProduct = (particularProduct) => {
        setSelectedTitle("delete_Category_Product")
        setSelectedCategoryInfo(particularProduct)
    }


    //  Detele category api
    const DeleteCategoryFunc = async () => {
        let deleteCatgorory = await DeleteCategory(ADMIN_DELETE_FEATURED_CATEGORY, {
            "category_id": SelectedCategoryInfo?.category_id
        })
        if (deleteCatgorory) {
            //  removing the catgory from the list
            setCategoryFeatured((arr) => {
                return arr.filter((ele) => {
                    return ele?.category_id !== SelectedCategoryInfo?.category_id
                })
            })
            toggle()
            success("Category Deleted Successfully")
        }
    }

    //  calling the delete product from category
    const DeleteCategoryProduct = async () => {

        let selectedCategory = CategoryFeatured.find((ele) => ele?.category_id === SelectedCategoryInfo?.category_id)

        let payload = {
            "category_id": selectedCategory?.category_id,
            "product_ids": [SelectedCategoryInfo?.id]
        }
        let deleteProductFromCatgorory = await DeleteCategory(ADMIN_DELETE_FEATURED_CATEGORY, payload)
        if (deleteProductFromCatgorory) {
            //  removing the catgory from the list
            setCategoryFeatured((prevCategories) => {
                // We map over the existing array of categories to create a new one
                return prevCategories.map((category) => {
                    // Find the category that matches the one we want to update
                    if (category.category_id === SelectedCategoryInfo?.category_id) {
                        // Return a new object for the updated category
                        return {
                            ...category,
                            // Filter out the specific product from the products array
                            products: category.products.filter(
                                (product) => product.id !== SelectedCategoryInfo?.id
                            ),
                        };
                    }
                    return category;
                });
            });
            toggle()
            success(`${SelectedCategoryInfo?.name} removed from category`)
        }
    }

    const Components = [
        {
            title: "add_featured_category",
            comp: <AddCategoryFeaturedProductPopup
                toggle={toggle}
                Update={() => {
                    getAllFeaturedCategoryProducts(GET_HOME_FEATURED_PRODUCTS, {})
                }}
            />
        },
        {
            title: "update_featured_category",
            comp: <AddCategoryFeaturedProductPopup toggle={toggle} />
        },
        {
            title: "delete_Category",
            comp: <DeleteConfirmationModal
                categoryName={`${SelectedCategoryInfo?.category} From category featured`}
                toggle={toggle}
                loading={DeleteCategoryLoading}
                handleDelete={DeleteCategoryFunc}
            />
        },
        {
            title: "delete_Category_Product",
            comp: <DeleteConfirmationModal
                categoryName={`${SelectedCategoryInfo?.name} From Category `}
                toggle={toggle}
                loading={DeleteCategoryLoading}
                handleDelete={DeleteCategoryProduct}
            />
        },

    ]

    const GetFeaturedCategoryComp = (title) => {
        let Component = Components.find(ele => ele?.title === title)
        if (!Component) {
            return <></>
        }

        return Component.comp
    }


    useEffect(() => {
        getAllFeaturedCategoryProducts(GET_HOME_FEATURED_PRODUCTS, {})
    }, [])

    useEffect(() => {
        if (FeaturedCategoryProducts) {
            setCategoryFeatured(FeaturedCategoryProducts)
        }

    }, [FeaturedCategoryProducts])


    return (
        <Container fluid className="py-4 border-0">
            <div className="d-flex justify-content-between container-fluid">
                <h3>Category Featured Products</h3>
                <Button color="primary" size="lg" type="button" onClick={() => {
                    setSelectedTitle("add_featured_category")
                }} className="rounded btn-solid">
                    Add New Category
                </Button>
            </div>
            <HomeCatagoryFeatured
                featuredProducts={CategoryFeatured}
                DeleteEnteirCategory={DeleteEnteirCategory}
                DeleteParticularProduct={DeleteParticularProduct} />
            {/* <AddCategoryFeaturedProductPopup toggle={()=>{}} /> */}
            {GetFeaturedCategoryComp(selectedTitle)}
        </Container>
    )
}
export default Page