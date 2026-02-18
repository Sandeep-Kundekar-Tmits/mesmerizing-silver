export const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
 
// ms-admin apis
// login api
export const ADMIN_LOGIN = `${BASE_URL}/api-op/login/`


// get all category
export const ADMIN_GET_ALL_CATEGORIES = `${BASE_URL}/api-op/category/`

// post Category
export const ADMIN_POST_CATEGORY = `${BASE_URL}/api-op/category/create/`

// update category
export const ADMIN_UPDATE_CATEGORY = `${BASE_URL}/api-op/category/`    //  api-op/category/<int:pk>/update/

// delete category
export const ADMIN_DELETE_CATEGORY = `${BASE_URL}/api-op/category/`       //  api-op/category/<int:pk>/delete/


//  get sub Categories
export const ADMIN_GET_SUBCATEGORY = `${BASE_URL}/api-op/category-sub/`


// get all added products
export const ADMIN_GET_PRODUCTS = `${BASE_URL}/api-op/products/`


// get all tags
export const ADMIN_GET_ALL_TAGS = `${BASE_URL}/api-op/tag/`

// add new Tag
export const ADMIN_ADD_NEW_TAGE = `${BASE_URL}/api-op/tag/create/`

// add new subCategory
export const ADMIN_ADD_SUB_CATEGORY = `${BASE_URL}/api-op/category-sub/create/`

//  create age
export const ADMIN_CREATE_AGE = `${BASE_URL}/api-op/age/create/`

// GET ALL AGES
export const ADMIN_GET_ALL_AGES = `${BASE_URL}/api-op/age/`


//  create Product 
export const ADMIN_ADD_NEW_PRODUCT = `${BASE_URL}/api-op/products/create/`


//  create the slider banners 
export const ADMIN_CREATE_SLIDER_BANNER = `${BASE_URL}/api-op/slider-banners/create/`

// get all side banners
export const GET_ALL_SIDE_BANNERS = `${BASE_URL}/api-op/slider-banners/`

// create the Offer Banners
export const ADMIN_CREATE_OFFER_BANNER = `${BASE_URL}/api-op/offer-banners/create/`


//  get all Offer Banners
export const GET_ALL_OFFER_BANNERS = `${BASE_URL}/api-op/offer-banners/`


// get all category and subcategory banners
export const GET_ALL_CATEGORY_SUBCATEGORY_BANNERS = `${BASE_URL}/api-op/category-banners/`

// create the new category and subcategory banner

export const ADMIN_CREATE_NEW_CATEGORY_SUBCATEGORY_BANNER = `${BASE_URL}/api-op/category-banners/create/`

// get get-home-hot-sellers

export const ADMIN_GET_HOT_SELLER_PRODUCTS = `${BASE_URL}/get-home-hot-sellers/`

//  get hotseller product search 

export const ADMIN_SEARCH_PRODUCT_BY_NAME = `${BASE_URL}/api-op/products/search-by-name/`

// add  hot seller product
export const ADMIN_ADD_PRODUCTS_TO_HOT_SELLER = `${BASE_URL}/api-op/products/best-sellers/add/`

//  best seller delete product
export const ADMIN_DELETE_BEST_SELLER_PRODUCT = `${BASE_URL}/api-op/products/best-sellers/delete/`  // {<int:product_id>} GET 

// get home featured categories
export const ADMIN_GET_HOME_FEATURED_CATEGORY = `${BASE_URL}/api-op/categories/home-featured/`

//  post the products in to featured category

export const ADMIN_ADD_PRODUCTS_TO_FEATURED_CATEGORY = `${BASE_URL}/api-op/products/category-featured/add/`

//  admin delete featured product 
export const ADMIN_DELETE_FEATURED_CATEGORY = `${BASE_URL}/api-op/products/category-featured/delete/`

// delete product  specific image {/api-op/products/23/9/delete/}  /api-op/product/{imageId}/{productId}/delete/
export const ADMIN_DELETE_PRODUCT_IMG = `${BASE_URL}/api-op/products`

// admin get all coupons codes apis
export const ADMIN_GET_ALL_COUPONS_CODES = `${BASE_URL}/api-op/coupons/`

// admin create new coupon api
export const ADMIN_CREATE_NEW_COUPON_CODE = `${BASE_URL}/api-op/coupons/create/`

//  admin get specific coupon code api
export const ADMIN_GET_SPECIFIC_COUPON_CODE = `${BASE_URL}/api-op/coupons/` // <int:pk>/

//  admin update coupon code api
export const ADMIN_UPDATE_COUPON_CODE = `${BASE_URL}/api-op/coupons/` // <int:pk>/update/


// admin delete coupon code
export const ADMIN_DELETE_COUPON_CODE = `${BASE_URL}/api-op/coupons/` // <int:pk>/delete/


//  admin get orders as per data and status
export const ADMIN_GET_OREDERS = `${BASE_URL}/order-management/get-order-list/`

// admin get customer list api
export const GET_ADMIN_USER_LIST = `${BASE_URL}/customer-list/`

//  admin get subcriptions api
export const ADMI_GET_SUBSCRIPTION_LIST = `${BASE_URL}/api-op/subscribed/`

// ----------------------------------------------------------------------------




// all frontend apis


//get menu api
export const GET_ALL_MENU = `${BASE_URL}/get-menu-categories/`

//get category products
export const GET_CATEGORY_PRODUCTS = `${BASE_URL}/get-category-products/`

// get all cart details
export const GET_ALL_CART_DETAILS_URl = `${BASE_URL}/ms-cart/` // post request

// get perticular Product Details
export const GET_SPECIFIC_PRODUCT = `${BASE_URL}/get-product/`

//Sigup api
export const CUSTOMER_SIGNUP = `${BASE_URL}/customer-register/`

//send otp
export const CUSTOMER_SEND_OTP = `${BASE_URL}/customer-otp/`

//verify-otp
export const VERIFY_OTP = `${BASE_URL}/verify-otp/`

//customer-login
export const COSTOMER_LOGIN = `${BASE_URL}/customer-login/`

//customer-logout
export const CUSTOMER_LOGOUT = `${BASE_URL}/customer-logout/`


// main home slider 
export const MAIN_HOME_SLIDER = `${BASE_URL}/get-home-slider-banners/`


// get grid banners

export const GET_MAIN_GRRID_BANNERS = `${BASE_URL}/get-feat-cat-banners/`

//  get All offer banners

export const GET_ALL_OFFERS_BANNERS = `${BASE_URL}/get-offer-banners/`

// get home category icons

export const GET_HOME_CATEGORY_IOCONS = `${BASE_URL}/get-category_icons/`

// get  Top Collections (get-home-hot-sellers/)

export const GET_TOP_COLLECTIONS = `${BASE_URL}/get-home-hot-sellers/`

// get home category featured
export const GET_HOME_FEATURED_PRODUCTS = `${BASE_URL}/get-home-category-featured-products/`

//  get customer addresses list
export const GET_ALL_CUSTOMER_ADDRESSES = `${BASE_URL}/customer/address/list/`


//  add new  address
export const ADD_NEW_ADDRESSES = `${BASE_URL}/customer/address/add/`

// update address 

export const UPDATE_ADDRESS = `${BASE_URL}/customer/address/update/`

//  delete (deactive the address)
export const DEACTIVATE_ADDRESS = `${BASE_URL}/customer/address/deactivate/`

//  get customer profile
export const GET_CUSTOMER_PROFILE = `${BASE_URL}/customer/profile/`

// update customer profile
export const UPDATE_CUSTOMER_PROFILE = `${BASE_URL}/customer/profile/update/`


// deactivate customer account
export const DEACTIVATE_CUSTOMER_ACCOUNT = `${BASE_URL}/customer/profile/deactivate/`


// get collection filter  information

export const GET_FILTERED_INFO = `${BASE_URL}/get-category-filters/`

// search product with pagination
export const GET_SEARCH_PRODUCT_WITH_PAGINATION = `${BASE_URL}/search` // ?page=2&q=silver

// apply coupon code
export const APPLY_COUPON_CODE = `${BASE_URL}/apply-coupon/`

// save customer order
export const SAVE_CUSTOMER_ORDER = `${BASE_URL}/save-customer-order/`  // POST request

//payment varification
export const PAYMENT_VERIFICATION = `${BASE_URL}/razorpay-payment-status-verify/` // POST  request


// manage order api
export const MANAGE_ORDER_API = `${BASE_URL}/customer-orders/`


//  forgot password 
export const FORGOT_PASSWORD = `${BASE_URL}/forgot-password/` // POST


//  reset password
export const VERIFY_RESET_PASSWORD = `${BASE_URL}/verify-forgot-password/`  // POST


//  subscribe user post api
export const SUBSCRIBE_USER = `${BASE_URL}/subscribe/`

// get meta description of the product
export const GET_PRODUCT_META_DATA = `${BASE_URL}/get-product-meta/`   // POST
// note

// customer_token_name = customer_token (key in localstorage)