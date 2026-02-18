import { DELETE_CART_ITEM, DELETE_CART_ITEM_ERROR, DELETE_CART_ITEM_REQUEST } from "../../actions/CartActions/DeleteCartAction";


const initialState = {
  loading: false,
  error: null,
  DeleteCartData: null
};

export const DeleteCartReducer = (state = initialState, action) => {
  switch (action.type) {
    case DELETE_CART_ITEM_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
        DeleteCartData: null
      };

    case DELETE_CART_ITEM:
      return {
        ...state,
        loading: false,
        DeleteCartData: action.payload,
        error: null
      };

    case DELETE_CART_ITEM_ERROR:
      return {
        ...state,
        loading: false,
        error: action.payload,
        DeleteCartData: null
      };
    default:
      return state;
  }
};
