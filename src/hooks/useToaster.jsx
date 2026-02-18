import { toast } from "react-toastify";
import { Slide } from "react-toastify";

const useToaster = () => {
    const defaultOptions = {
        position: "bottom-center",
        autoClose: 4000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: false,
        progress: undefined,
        theme: "light",
        transition: Slide,
        className: "jewelry-toast",
        toastClassName: "jewelry-toast-container",
        bodyClassName: "jewelry-toast-body"
    };

    // Success toast with jewelry-themed styling
    const success = (message, options = {}) =>
        toast.success(message, { 
            ...defaultOptions, 
            ...options,
            className: `${defaultOptions.className} success-toast`,
            icon: "💎"
        });

    // Error toast for important notifications
    const error = (message, options = {}) =>
        toast.error(message, { 
            ...defaultOptions, 
            ...options,
            autoClose: 6000,
            className: `${defaultOptions.className} error-toast`,
            icon: "❗"
        });

    // Info toast for general messages
    const info = (message, options = {}) =>
        toast.info(message, { 
            ...defaultOptions, 
            ...options,
            className: `${defaultOptions.className} info-toast`,
            icon: "ℹ️"
        });

    // Warning toast for important notices
    const warning = (message, options = {}) =>
        toast.warning(message, { 
            ...defaultOptions, 
            ...options,
            className: `${defaultOptions.className} warning-toast`,
            icon: "⚠️"
        });

    // Special toast for cart/add to cart actions
    const cartAction = (message, options = {}) =>
        toast.success(message, {
            ...defaultOptions,
            ...options,
            position: "bottom-center",
            className: `${defaultOptions.className} cart-toast`,
            icon: "🛒",
            autoClose: 3000
        });

    // Special toast for wishlist actions
    const wishlistAction = (message, options = {}) =>
        toast.success(message, {
            ...defaultOptions,
            ...options,
            position: "bottom-right",
            className: `${defaultOptions.className} wishlist-toast`,
            icon: "❤️",
            autoClose: 3000
        });

    return { success, error, info, warning, cartAction, wishlistAction };
};

export default useToaster;