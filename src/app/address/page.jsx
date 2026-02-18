"use client"
import { Container } from "reactstrap"
import AddressList from "../../../components/Profile/AddressList"
import Breadcrumbs from "../../../components/Breadcrubs"

const page = () => {
    return (
        <div className="bg-white" style={{ minHeight: 'auto' }}>
            <Container fluid className="py-2 px-3">
                <AddressList />
            </Container>
        </div>
    )
}
export default page