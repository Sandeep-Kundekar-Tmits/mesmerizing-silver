"use client"
import { usePostApiCall } from "@/hooks/usePostApi"
import OTPScreen from "../../../components/Auth/OTPScreen"
import { initializeDeviceId } from "@/utilities/DeviceId"
import { CUSTOMER_SEND_OTP, GET_CUSTOMER_PROFILE, VERIFY_OTP } from "@/constant"
import { useCustomGetApi } from "@/hooks/CustomerHooks/useCustomGetApi"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"


const page = () => {
    const navigate = useRouter()
    const [userEmail, setUserEmail] = useState()

    // customer  send otp api 
    const { postData: SendOTP, error: SendOtpError, loading: OTPloading } = usePostApiCall(false, "OTP has sent on your email id", () => { })
    // customer otp varification api
    const { postData: VerifyOtpFunc, loading: VerifyOtpLoading, error: verifyOtpError } = usePostApiCall(false, "User Verified successfully", () => { })
    //  defining the get customer info api
    const { getData: GetCustomerInfo, data: CustomerData, loading: CustomerInfoLoading } = useCustomGetApi(true)
    // verify otp api call
    const VerifyOtp = async (otp) => {
        let device_id = initializeDeviceId()
        let isVerified = await VerifyOtpFunc(VERIFY_OTP, {
            email_id: userEmail,
            otp_code: otp,
            device_id: device_id
        })

        if (isVerified) {
            localStorage.setItem("customer_token", JSON.stringify(isVerified.token))
            localStorage.setItem("customer_id", JSON.stringify(isVerified?.customer_id))
            navigate.push("/profile")
        }
    }

    const ResendOtp = async () => {
        let isOtpSend = await SendOTP(CUSTOMER_SEND_OTP, {
            email_id: SignUpInfo.email_id
        })

    }


    useEffect(() => {
        GetCustomerInfo(GET_CUSTOMER_PROFILE)
    }, [])

    useEffect(() => {
        if (CustomerData) {
            setUserEmail(CustomerData?.data?.email_id)
        }

    }, [CustomerData])

    return (
        <div className="w-100 h-100 bg-white">
            <OTPScreen
                isshowLogin={false}
                // BacktoLogin={BackToLoginPage}
                ResendOtp={ResendOtp}
                VerifyOtp={VerifyOtp}
                userEmail={userEmail}
                loading={VerifyOtpLoading}
            />
        </div>
    )
}
export default page