"use client"
import { useRouter } from "next/navigation"
import { useEffect } from "react"


export default function loginLayout({ children }) {
    const navigate = useRouter()
    useEffect(() => {
        let isLoggedIn = JSON.parse(localStorage.getItem("customer_token"))
        if (isLoggedIn) {
            navigate.push("/")
        }
    }, [])
    return (
        <div className="bg-white" style={{ minHeight: "auto" }}>
            {/* <Breadcrubs parent={"Home"} title={"Login"} /> */}
            {children}
        </div>
    )
}