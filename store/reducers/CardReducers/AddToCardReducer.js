import {
    ADD_TO_CART,
    ADD_TO_CART_ERROR,
    ADD_TO_CART_HIDE,
    ADD_TO_CART_REQUEST,
    ADD_TO_CART_SHOW
} from "../../actions/CartActions/AddToCardAction";

let InitialData = {
    IsSideBarOpen: false,
    CartResponse: null,
    CartLoading: false,
    CartError: null
}


export const AddToCartReducer = (state = InitialData, action) => {
    switch (action.type) {
        case ADD_TO_CART:
            return {
                ...state,
                CartResponse: action?.payload,
                CartLoading: false
            }
        case ADD_TO_CART_REQUEST:
            return {
                ...state,
                CartLoading: true,
                CartError: null
            }
        case ADD_TO_CART_ERROR:
            return {
                ...state,
                CartLoading: false,
                CartError: action.payload
            }
        case ADD_TO_CART_SHOW:
            return {
                ...state,
                IsSideBarOpen: true
            }
        case ADD_TO_CART_HIDE:
            return {
                ...state,
                IsSideBarOpen: false
            }
        default:
            return state
    }
}