import { ADD_SINGLE_CART_ID, DECREASE_CART_COUNT, GET_ALL_CART_DETAILS, GET_ALL_CART_DETAILS_ERROR, GET_ALL_CART_DETAILS_REQUEST, GET_ALL_CART_IDS, GET_CART_COUNT, INCREASE_CART_COUNT, REMOVE_CART_ID } from "../../actions/CartActions/GetCartDetailsActions";

const InitialData = {
    CartIds: [],
    CartCount: 0,
    CartData: null,
    CartDataLoaing: false,
    CardError: null
}

export const GetAllCardDetailsReducer = (state = InitialData, action) => {
    switch (action.type) {
        case GET_ALL_CART_DETAILS:
            return {
                ...state,
                CartDataLoaing: false,
                CartData: action.payload
            }
        case GET_ALL_CART_DETAILS_REQUEST:
            return {
                ...state,
                CartDataLoaing: true,
                CardError: null
            }
        case GET_ALL_CART_DETAILS_ERROR:
            return {
                ...state,
                CartDataLoaing: false,
                CardError: null
            }
        case GET_CART_COUNT:
            return {
                ...state,
                CartCount: action.payload
            }
        case INCREASE_CART_COUNT:
            return {
                ...state,
                CartCount: state.CartCount + 1
            }
        case DECREASE_CART_COUNT:
            return {
                ...state,
                CartCount: state.CartCount - 1
            }
        case GET_ALL_CART_IDS:
            return {
                ...state,
                CartIds: action?.payload
            }
        case REMOVE_CART_ID:
            return {
                ...state,
                CartIds: state.CartIds.filter((id) => id !== action?.payload)
            }
        case ADD_SINGLE_CART_ID:
            let ids = [...state.CartIds, action.payload]
            return {
                ...state,
                CartIds: ids
            }
        default:
            return state
    }
}