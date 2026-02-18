import Breadcrubs from "../../../components/Breadcrubs"


export default function layout({ children }) {
    return <>
        <div className="bg-white" style={{ minHeight: "60vh" }}>
            {/* <Breadcrubs parent={"Home"} title={"Forget Password"} /> */}
            {children}
        </div>
    </>
}
