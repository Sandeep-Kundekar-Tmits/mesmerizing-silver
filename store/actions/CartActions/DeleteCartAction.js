
import { GET_ALL_CART_DETAILS_URl } from "@/constant"
import useToaster from "@/hooks/useToaster"
import { Decreament_CartCount, RemoveCartId } from "./GetCartDetailsActions"

export const DELETE_CART_ITEM = "DELETE_CART_ITEM"
export const DELETE_CART_ITEM_REQUEST = "DELETE_CART_ITEM_REQUEST"
export const DELETE_CART_ITEM_ERROR = "DELETE_CART_ITEM_ERROR"

// Action creators
export const DeleteCartItem = (payload) => {
    return {
        type: DELETE_CART_ITEM,
        payload: payload
    }
}

export const DeleteCartItemRequest = () => {
    return {
        type: DELETE_CART_ITEM_REQUEST
    }
}

export const DeleteCartItemError = (error) => {
    return {
        type: DELETE_CART_ITEM_ERROR,
        payload: error
    }
}

const { success } = useToaster()

// API call for deleting cart item
export const DeleteCartItemApiCall = (payload, callback = null) => {
    return async (Dispatch) => {
        let token = JSON.parse(localStorage.getItem("customer_token"))
        let headersObj = {
            "content-type": "application/json"
        }

        if (token) {
            headersObj.Authorization = `Token ${token}`
        }

        try {
            Dispatch(DeleteCartItemRequest())
            let response = await fetch(`${GET_ALL_CART_DETAILS_URl}remove/`, {
                method: "post",
                headers: headersObj,
                body: JSON.stringify(payload)
            })

            let data = await response.json()

            if (data) {
                Dispatch(DeleteCartItem(data))
                Dispatch(Decreament_CartCount())
                Dispatch(RemoveCartId(payload?.productId))
                success(data?.message || "Item removed from cart successfully")
                if (callback) {
                    callback()
                }
            }
        } catch (error) {
            Dispatch(DeleteCartItemError(error))
        }
    }
}