export const ODER_SUCCESS = "ORDER_SUCCESS"

export const OrderSuccessAction = (data) => {
    return {
        type: ODER_SUCCESS,
        payload: data
    }
}

