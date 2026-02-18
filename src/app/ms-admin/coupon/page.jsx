"use client"
import { useGetApiCall } from "@/hooks/useGetApi"
import { useEffect, useMemo, useState } from "react"
import CouponTable from "../../../../components/AdminCouponCode/CouponTable"
import { ADMIN_CREATE_NEW_COUPON_CODE, ADMIN_DELETE_COUPON_CODE, ADMIN_GET_ALL_COUPONS_CODES, ADMIN_UPDATE_COUPON_CODE } from "@/constant"
import { Button, Container } from "reactstrap"
import CouponModal from "../../../../components/AdminCouponCode/CouponModal"
import { usePostApiCall } from "@/hooks/usePostApi"
import { usePutApi } from "@/hooks/usePutApi"
import CouponDetailsModal from "../../../../components/AdminCouponCode/CouponDetailsModal"
import DeleteConfirmationModal from "../../../../components/categoryManagement/DeleteConfirmationModal"
import { useDeleteApiCall } from "@/hooks/useDeleteApi"
const page = () => {
    const [SelectedTitle, setSelectedTitle] = useState("")
    const Toggle = () => setSelectedTitle("")
    const [allCoupons, setAllCoupons] = useState([])
    const [SelectedCoupon, setSelectedCoupon] = useState(null)
    //  defining the get all Coupons codes api
    const { apifunc: GetAllCoupons, data: AllCouponCodes, loading, AllCouponsCodesLoading } = useGetApiCall(true)
    // defining the create new Coupon api
    const { postData: CreateNewCouponApi, loading: CreatedNewCouponLoading } = usePostApiCall(true, "New Coupon Is Added Successfully", Toggle)

    // defining the update coupon api
    const { putData: UpdateCouponCodeApi, loading: UpdateCouponLoading } = usePutApi(true, "Coupon Code Updated Successfully", Toggle)

    // defining the delete coupon code api
    const { deleteData: DeleteCouponCode, loading: DeleteCouponCodeLoading } = useDeleteApiCall(true, "Coupon Code Deleted Successfully", Toggle)
    // calling the create new coupon api
    const CreateNewCoupon = async (CouponCode) => {
        let newCoupon = await CreateNewCouponApi(ADMIN_CREATE_NEW_COUPON_CODE, CouponCode)

        if (newCoupon) {
            setAllCoupons((prev) => ([...prev, newCoupon]))
        }
    }

    // update coupon code  api calling
    const UpdateCouponCode = async (DataToUpdate) => {
        let CouponCodeUpdateData = await UpdateCouponCodeApi(`${ADMIN_UPDATE_COUPON_CODE}${DataToUpdate?.id}/update/`, DataToUpdate)
        if (CouponCodeUpdateData) {
            // update in states
            setAllCoupons((pre) => {
                return pre.map((ele) => {
                    if (ele?.id === DataToUpdate?.id) {
                        return {
                            ...CouponCodeUpdateData
                        }
                    }
                    else {
                        return {
                            ...ele
                        }
                    }
                })
            })
        }
    }


    const ComponentArr = [
        {
            title: "Add_Coupon",
            Component: <CouponModal
                isOpen={true}
                toggle={Toggle}
                submitNewForm={CreateNewCoupon}
                loading={CreatedNewCouponLoading} />
        },
        {
            title: "Update_Coupon",
            Component: <CouponModal
                isOpen={true}
                UpdateForm={UpdateCouponCode}
                toggle={Toggle}
                IdToUpdate={SelectedCoupon?.id}
                isToUpdate={true}
                initialValues={SelectedCoupon}
                loading={UpdateCouponLoading} />
        },
        {
            title: "View_Coupon",
            Component: <CouponDetailsModal
                isOpen={true}
                toggle={Toggle}
                id={SelectedCoupon?.id} />
        },
        {
            title: "Delete_Coupon",
            Component: <DeleteConfirmationModal
                toggle={Toggle}
                loading={DeleteCouponCodeLoading}
                handleDelete={async () => {
                    // api calling
                    let isDeletd = await DeleteCouponCode(`${ADMIN_DELETE_COUPON_CODE}${SelectedCoupon?.id}/delete/`)
                    if (isDeletd) {
                        setAllCoupons((prev) => {
                            return prev.filter((ele) => {
                                return ele?.id !== SelectedCoupon?.id
                            })
                        })
                    }
                }} />
        }
    ]


    // return the popup components
    const ReturnComponent = (title) => {
        let Component = ComponentArr.find((ele) => ele.title === title)
        if (Component) {
            return Component.Component
        }
        return <></>
    }

    useEffect(() => {
        // calling  the get all Coupons code api
        GetAllCoupons(ADMIN_GET_ALL_COUPONS_CODES)
    }, [])

    useEffect(() => {
        if (AllCouponCodes) {
            setAllCoupons(AllCouponCodes)
        }

    }, [AllCouponCodes])
    return (
        <Container
            fluid className="py-4 border-0">
            <div className="d-flex justify-content-between container-fluid">
                <div>
                    <h3 className="mb-0">Coupon Code Management</h3>
                    <p className="pb-0 pt-0 mb-0 mt-0">Manage your promotional coupons and discounts</p>
                </div>
                <Button className="btn-solid rounded-3 pb-3 " onClick={() => {
                    setSelectedTitle("Add_Coupon")
                }} style={{ height: "3.2rem" }}>Add New Coupon</Button>
            </div>
            {/* coupon  table */}
            <CouponTable
                coupons={allCoupons}
                onEdit={(DataToUpdate) => {
                    setSelectedCoupon(DataToUpdate)
                    setSelectedTitle("Update_Coupon")
                }}
                onView={(CouponCode) => {
                    setSelectedCoupon(CouponCode)
                    setSelectedTitle("View_Coupon")
                }}
                onDelete={(CouponCode) => {
                    setSelectedCoupon(CouponCode)
                    setSelectedTitle("Delete_Coupon")
                }} />

            {/* Popups */}
            {ReturnComponent(SelectedTitle)}
        </Container>
    )
}
export default page