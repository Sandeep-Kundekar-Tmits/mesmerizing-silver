import { GET_ALL_CART_DETAILS_URl } from "@/constant"

export const GET_ALL_CART_SUMMERY = "GET_ALL_CART_SUMMERY"
export const GET_ALL_CART_SUMMERY_REQUEST = "GET_ALL_CART_SUMMERY_REQUEST"
export const GET_ALL_CART_SUMMERY_ERROR = "GET_ALL_CART_SUMMERY_ERROR"


export const GetAllCartSummery = (payload) => {
    return {
        type: GET_ALL_CART_SUMMERY,
        payload: payload
    }
}


export const GetAllCartSummeryRequest = () => {
    return {
        type: GET_ALL_CART_SUMMERY_REQUEST
    }
}


export const GetAllCartSummeryError = (Err) => {
    return {
        type: GET_ALL_CART_SUMMERY_ERROR,
        payload: Err
    }
}


// api call

export const GetAllCartSummeryApiCall = (payload) => {
    return async (Dispatch) => {
        let token = JSON.parse(localStorage.getItem("customer_token"))
        let headersObj = {}
        if (token) {
            headersObj = {
                "content-type": "application/json",
                "Authorization": `Token ${JSON.parse(localStorage.getItem("customer_token"))}`
            }
        }
        else {
            headersObj = {
                "content-type": "application/json",
            }
        }
        try {
            Dispatch(GetAllCartSummeryRequest())
            let response = await fetch(`${GET_ALL_CART_DETAILS_URl}summary/`, {
                method: "post",
                headers: {
                    ...headersObj
                },
                body: JSON.stringify(payload)
            })
            let data = await response.json()
            if (data) {
                Dispatch(GetAllCartSummery(data))
            }
        } catch (error) {
            Dispatch(GetAllCartSummeryError(error))
        }
    }
}

