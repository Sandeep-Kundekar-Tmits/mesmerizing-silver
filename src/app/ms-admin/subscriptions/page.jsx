"use client"
import { Button } from "reactstrap"
import SubscribeTable from "../../../../components/Subscription/SubscribeTable"
import { useEffect, useState } from "react"
import { useGetApiCall } from "@/hooks/useGetApi"
import { ADMI_GET_SUBSCRIPTION_LIST } from "@/constant"
const page = () => {
    const [Subscriptions, setSubscription] = useState([])

    // defining the get subscription api
    const { apifunc: GetAdminSubscription, data: AdminSubscriptionList, loading: AdminSubscriptionLoading } = useGetApiCall(true)

    useEffect((ele) => {
        GetAdminSubscription(ADMI_GET_SUBSCRIPTION_LIST)
    }, [])

    useEffect((ele) => {
        if (AdminSubscriptionList) {
            setSubscription(AdminSubscriptionList?.results)
        }
    }, [AdminSubscriptionList])
    return (
        <div className='mt-4'>
            <div className="d-flex container-fluid justify-content-between">
                <h3>Subscription Management</h3>


                {/*  add Category model popup and other popups */}

            </div>
            <>
                <SubscribeTable
                    subscriptions={Subscriptions}
                    isLoading={AdminSubscriptionLoading} />
            </>
        </div>
    )
}

export default page