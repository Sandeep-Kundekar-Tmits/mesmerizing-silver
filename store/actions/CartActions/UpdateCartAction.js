import { GET_ALL_CART_DETAILS_URl } from "@/constant"
import useToaster from "@/hooks/useToaster"

export const UPDATE_CART_ITEM = "UPDATE_CART_ITEM"
export const UPDATE_CART_ITEM_REQUEST = "UPDATE_CART_ITEM_REQUEST"
export const UPDATE_CART_ITEM_ERROR = "UPDATE_CART_ITEM_ERROR"

// 
export const UpdateCartItem = (payload) => {
    return {
        type: UPDATE_CART_ITEM,
        payload: payload
    }
}

export const UpdateCartItemRequest = () => {
    return {
        type: UPDATE_CART_ITEM_REQUEST
    }
}

export const UpdateCartItemError = (Err) => {
    return {
        type: UPDATE_CART_ITEM_ERROR,
        payload: Err
    }
}

const { success } = useToaster()

//  updateApi call

export const UpdateCartItemApiCall = (payload, callback = null) => {
    return async (Dispatch) => {
                Dispatch(UpdateCartItemRequest())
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
            let response = await fetch(`${GET_ALL_CART_DETAILS_URl}update/`, {
                method: "post",
                headers: {
                    ...headersObj
                },
                body: JSON.stringify(payload)
            })
            let data = await response.json()

            if (data) {
                Dispatch(UpdateCartItem(data))
                success(data?.message)
                if (callback) {
                    callback()
                }
            }
        } catch (error) {
            Dispatch(UpdateCartItemError(error))
        }
    }
}