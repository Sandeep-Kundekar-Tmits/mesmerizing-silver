
import { useRouter } from "next/navigation"
import { usePostApiCall } from "./usePostApi"


export const useMsAdminLogin = () => {
    const navigate = useRouter()
    const { postData, error, loading, data } = usePostApiCall(false, "Admin Login Success")


    const msAdminLogin = async (url, payload, successRedirectPath = '/ms-admin/products') => {
        try {
          let newData=  await postData(url, payload)

            // If successful and we have data
            if (newData) {
                       localStorage.setItem('refresh_token', JSON.stringify(newData.refresh))
                localStorage.setItem('access_token', JSON.stringify(newData.access))
                // Store tokens in localStorage
         

                // Navigate to success page
                navigate.push(successRedirectPath)
                // navigate(successRedirectPath)
            }
        } catch (err) {
            console.error('Login failed:', err)
            // Error handling is already done by usePostApiCall
        }
    }

    return { msAdminLogin, error, loading }
}