"use client"
import { useState } from "react"

const ProductHighlight = ({ highlight = "" }) => {
    const [isExpanded, setIsExpanded] = useState(false)
    const truncateLength = 150
    const needsTruncation = highlight?.length > truncateLength
    
    const toggleExpand = () => setIsExpanded(!isExpanded)

    return (
        <div className="mb-1 mt-0">
            <h5 className="font-weight-bold pb-0 mb-0">Highlights</h5>
            <p className='pb-0 pt-0 mt-0'>
                {needsTruncation && !isExpanded 
                    ? `${highlight.substring(0, truncateLength)}`
                    : highlight
                }
                {needsTruncation && (
                    <button 
                        onClick={toggleExpand}
                        className="btn  p-0 text-primary ms-1"
                    >
                        {isExpanded ? "See less" : "...See more"}
                    </button>
                )}
            </p>
        </div>
    )
}

export default ProductHighlight