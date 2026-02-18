import { ODER_SUCCESS } from "../actions/OrderSuccessAction"

let InitialData = {
    SuccessData: null
}

export const SuccessOrderReducer = (state = InitialData, action) => {

    switch (action.type) {
        case ODER_SUCCESS:
            return {
                ...state,
                SuccessData: action.payload
            }
        default:
            return {
                ...state
            }
    }
}