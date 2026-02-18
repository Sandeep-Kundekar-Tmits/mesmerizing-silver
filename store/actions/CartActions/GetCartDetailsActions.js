import { GET_ALL_CART_DETAILS_URl } from "@/constant"

export const GET_ALL_CART_DETAILS = "GET_ALL_CART_DETAILS"
export const GET_ALL_CART_DETAILS_REQUEST = "GET_ALL_CART_DETAILS_REQUEST"
export const GET_ALL_CART_DETAILS_ERROR = "GET_ALL_CART_DETAILS_ERROR"
export const GET_CART_COUNT = "GET_CART_COUNT"
export const INCREASE_CART_COUNT = "INCREASE_CART_COUNT"
export const DECREASE_CART_COUNT = "DECREASE_CART_COUNT"

// get all cart ids
export const GET_ALL_CART_IDS = "GET_ALL_CART_IDS"
export const REMOVE_CART_ID = "REMOVE_CART_ID"
export const ADD_SINGLE_CART_ID = "ADD_SINGLE_CART_ID"

// data
export const GetAllCarts = (payload) => {
    return {
        type: GET_ALL_CART_DETAILS,
        payload: payload
    }
}

// loading
export const GetAllCartsRequest = () => {
    return {
        type: GET_ALL_CART_DETAILS_REQUEST
    }
}

// error
export const GetAllCartsError = (Err) => {
    return {
        type: GET_ALL_CART_DETAILS_ERROR,
        payload: Err
    }
}


// get cart count
export const getCartCount = (payload) => {
    return {
        type: GET_CART_COUNT,
        payload: payload
    }
}

// getting all card Ids
export const GetAllCardIds = (payload) => {
    return {
        type: GET_ALL_CART_IDS,
        payload: payload
    }
}


// add single cart id
export const AddSingleCartId = (payload) => {
    return {
        type: ADD_SINGLE_CART_ID,
        payload: payload
    }
}

// remove cart id

export const RemoveCartId = (payload) => {
    return {
        type: REMOVE_CART_ID,
        payload: payload
    }
}

// increament count
export const Increament_CartCount = () => {
    return {
        type: INCREASE_CART_COUNT
    }
}

export const Decreament_CartCount = () => {
    return {
        type: DECREASE_CART_COUNT
    }
}
//  api call for the adding the product in to the CART
export const GetAllCartApiCall = (payload) => {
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
            dispatch(GetAllCartsRequest())
            let response = await fetch(GET_ALL_CART_DETAILS_URl, {
                method: "POST",
                headers: {
                    ...headersObj
                },
                body: JSON.stringify(payload)
            })
            let data = await response.json()
            if (data) {
                dispatch(GetAllCarts(data))
                let count = data?.items?.length
                let cardIds = data?.items?.map((ele) => ele?.product_data?.id)
                dispatch(getCartCount(count))
                // getting all cart ids
                dispatch(GetAllCardIds(cardIds))
            }

        } catch (error) {
            dispatch(GetAllCartsError(error))
        }
    }
}
