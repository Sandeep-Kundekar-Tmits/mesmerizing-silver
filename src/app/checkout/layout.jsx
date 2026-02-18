import { Container } from "reactstrap";
import Breadcrubs from "../../../components/Breadcrubs";

export default function layout({children}) {
    return (
        <div className="bg-white" style={{ minHeight: "100vh"}}>
            <Breadcrubs parent={"Home"} title={"Checkout"} />
            <Container fluid>
                {children}
            </Container>
        </div>
    )
};
