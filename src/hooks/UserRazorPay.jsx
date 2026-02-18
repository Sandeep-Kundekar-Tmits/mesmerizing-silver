import { useRazorpay } from "react-razorpay";
import { useCallback } from "react";

const useRazorPay = () => {
    const { error, isLoading, Razorpay } = useRazorpay();

    const initiatePayment = useCallback((options) => {
        if (error) {
            console.error("Razorpay Error:", error);
            options.onError?.(error);
            return;
        }

        // if (isLoading) {
        //     console.log("Razorpay is initializing...");
        //     return;
        // }

        if (!Razorpay) {
            console.error("Razorpay not available");
            return;
        }

        const razorpayOptions = {
            key: options.key,
            amount: options.amount,
            currency: "INR",
            name: options.name || "Merchant",
            description: options.description || "Payment",
            order_id: options.order_id, // This should come from your server
            handler: options.onSuccess,
            prefill: {
                name: options.prefill?.name || "",
                email: options.prefill?.email || "",
                contact: options.prefill?.contact || "",
            },
            theme: {
                color: options.theme?.color || "#3399cc",
            },
        };

        const razorpayInstance = new Razorpay(razorpayOptions);
        razorpayInstance.open();
    }, [error, isLoading, Razorpay]);

    return { initiatePayment, error, isLoading };
};

export default useRazorPay;