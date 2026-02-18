import { Spinner } from "reactstrap"

const loading = () => {
    return (
        <div className="d-flex justify-content-center align-content-center" style={{ zIndex: 999 }}>
            <Spinner size="lg">
                Loading...
            </Spinner>
        </div>
    )
}
export default loading