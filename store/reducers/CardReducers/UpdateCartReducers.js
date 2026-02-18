import {
  UPDATE_CART_ITEM,
  UPDATE_CART_ITEM_ERROR,
  UPDATE_CART_ITEM_REQUEST
} from "../../actions/CartActions/UpdateCartAction";


const InitialData = {
  CartUpdateData: null,
  CartupdateDataLoading: false,
  CartupdateError: null
};

export const UpdateCartReducer = (state = InitialData, action) => {
  switch (action.type) {  // Removed ?. since action.type always exists in Redux
    case UPDATE_CART_ITEM_REQUEST:
      return {
        ...state,
        CartupdateDataLoading: true,  // Show loader immediately
        CartupdateError: null         // Reset errors on new request
      };

    case UPDATE_CART_ITEM:
      return {
        ...state,
        CartUpdateData: action.payload,
        CartupdateDataLoading: false, // Hide loader on success
        CartupdateError: null         // Clear any previous errors
      };

    case UPDATE_CART_ITEM_ERROR:
      return {
        ...state,
        CartupdateDataLoading: false, // Hide loader on error
        CartupdateError: action.payload
      };

    default:
      return state;
  }
};