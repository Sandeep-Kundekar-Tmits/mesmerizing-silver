import { GET_ALL_CART_SUMMERY, GET_ALL_CART_SUMMERY_ERROR, GET_ALL_CART_SUMMERY_REQUEST } from "../../actions/CartActions/CartSummeryActions";

let InitialData = {
    cartData: null,
    cardDataLoading: false,
    cardDataError: null
}

export const GetCartSummeryReducer = (state = InitialData, action) => {
    switch (action.type) {
        case GET_ALL_CART_SUMMERY:
            return {
                ...state,
                cartData: action.payload,
                cardDataLoading: false,
                cardDataError: null
            }
        case GET_ALL_CART_SUMMERY_REQUEST:
            return {
                ...state,
                cardDataLoading: true,
                cardDataError: null
            }
        case GET_ALL_CART_SUMMERY_ERROR:
            return {
                ...state,
                cardDataLoading: false,
                cardDataError: action.payload
            }

        default:
            return state;
    }
}