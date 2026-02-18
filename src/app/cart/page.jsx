import { memo } from "react";
import CardComponent from "./CardComponent"
const MemoizedCard = memo(CardComponent);

const page = () => {
    return (
        <>
            <MemoizedCard />
        </>
    )
}
export default page