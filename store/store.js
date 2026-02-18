import { createStore, combineReducers, applyMiddleware } from 'redux'
import { thunk } from "redux-thunk"
import { AddToCartReducer } from './reducers/CardReducers/AddToCardReducer'
import { GetAllCardDetailsReducer } from './reducers/CardReducers/GetAllCardDetailsReducer'
import { GetCartSummeryReducer } from './reducers/CardReducers/CartSummeryReducers'
import { UpdateCartReducer } from './reducers/CardReducers/UpdateCartReducers'
import { DeleteCartReducer } from './reducers/CardReducers/DeleteCartReducers'
import { SuccessOrderReducer } from './reducers/SuccessOrderReducer'
const rootReducer = combineReducers({
    AddToCart: AddToCartReducer,
    AllCartDetails: GetAllCardDetailsReducer,
    CartSummery: GetCartSummeryReducer,
    UpdateCart: UpdateCartReducer,
    DeleteCart: DeleteCartReducer,
    SuccessOrderData: SuccessOrderReducer
})

// Middleware (you can add your own)
const middleware = [thunk] // Add middleware like redux-thunk if needed

// Create store
const store = createStore(
    rootReducer,
    applyMiddleware(...middleware)
)

export default store