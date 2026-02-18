
import { GET_ALL_CART_DETAILS_URl } from "@/constant"
import { AddSingleCartId, Increament_CartCount } from "./GetCartDetailsActions"
import useToaster from "@/hooks/useToaster"

export const ADD_TO_CART = "ADD_TO_CART"
export const ADD_TO_CART_REQUEST = "ADD_TO_CART_REQUEST"
export const ADD_TO_CART_ERROR = "ADD_TO_CART_ERROR"
export const ADD_TO_CART_SHOW = "ADD_TO_CART_SHOW"
export const ADD_TO_CART_HIDE = "ADD_TO_CART_HIDE"


const { success ,cartAction} = useToaster()
// data
export const AddTOCardAction = (payload) => {
    return {
        type: ADD_TO_CART,
        payload: payload
    }
}

// loading
export const AddToCartRequest = () => {
    return {
        type: ADD_TO_CART_REQUEST
    }
}

// error
export const AddToCartError = (Err) => {
    return {
        type: ADD_TO_CART_ERROR,
        payload: Err
    }
}

// add to cart open

export const AddToCartShow = () => {
    return {
        type: ADD_TO_CART_SHOW
    }
}

export const AddToCartHide = () => {
    return {
        type: ADD_TO_CART_HIDE
    }
}

// add

//  api call for the adding the product in to the card
export const AddTOCardApiCall = (payload, callback = null) => {
    return async (dispatch) => {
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
            dispatch(AddToCartRequest())

            let response = await fetch(`${GET_ALL_CART_DETAILS_URl}add/`, {
                method: "post",
                headers: {
                    ...headersObj
                },
                body: JSON.stringify(payload)
            })
            let data = await response.json()

            if (data) {
                dispatch(AddTOCardAction(data))
                // toggle the side add to cart bar
                dispatch(AddToCartShow())

                //  hide after 4 sec

                setTimeout(() => {
                    dispatch(AddToCartHide())
                }, 3000);
                // update the Cart ids 
                if (data?.quantity === 1) {
                    dispatch(AddSingleCartId(data.product?.id))
                }
                //update the cart count
                dispatch(Increament_CartCount())
                cartAction(data?.message)
                if (callback) {
                    callback()
                }

            }
        } catch (error) {
            dispatch(AddToCartError(error?.message))
        }
    }
}
