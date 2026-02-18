const ProductCartLoadingSkeleton = () => {
    return (
        <div className="container py-4">
            {/* Header Section */}
            <div className="d-flex justify-content-between">
                <div className="skeleton-loader skeleton-text mb-2" style={{ height: '18rem', width: '50%' }}></div>
                <div className="w-50 ps-5">
                    <div className="mb-3">

                        <div className="skeleton-loader skeleton-text mb-2" style={{ height: '1.5rem', width: '60%' }}></div>
                        <div className="skeleton-loader skeleton-text" style={{ height: '1rem', width: '30%' }}></div>
                    </div>

                    {/* Product Title */}
                    <div className="skeleton-loader skeleton-text mb-3" style={{ height: '1.75rem', width: '80%' }}></div>

                    {/* SKU and Category */}
                    <div className="skeleton-loader skeleton-text mb-1" style={{ height: '1rem', width: '50%' }}></div>
                    <div className="skeleton-loader skeleton-text mb-3" style={{ height: '1rem', width: '70%' }}></div>

                    {/* Price Section */}
                    <div className="d-flex gap-3 mb-4">
                        <div className="skeleton-loader skeleton-text" style={{ height: '1.5rem', width: '30%' }}></div>
                        <div className="skeleton-loader skeleton-text" style={{ height: '1.5rem', width: '30%' }}></div>
                        <div className="skeleton-loader skeleton-text" style={{ height: '1.5rem', width: '30%' }}></div>
                    </div>

                    {/* Highlights Section */}
                    <div className="mb-3">
                        <div className="skeleton-loader skeleton-text mb-2" style={{ height: '1.25rem', width: '40%' }}></div>
                        <div className="skeleton-loader skeleton-text mb-1" style={{ height: '1rem', width: '90%' }}></div>
                        <div className="skeleton-loader skeleton-text mb-1" style={{ height: '1rem', width: '85%' }}></div>
                        <div className="skeleton-loader skeleton-text" style={{ height: '1rem', width: '80%' }}></div>
                    </div>

                    {/* Buttons */}
                    <div className="d-flex gap-3 mt-4">
                        <div className="skeleton-loader skeleton-text" style={{ height: '2.5rem', width: '40%' }}></div>
                        <div className="skeleton-loader skeleton-text" style={{ height: '2.5rem', width: '40%' }}></div>
                    </div>
                </div>
            </div>
            <div className="mb-3">
                <div className="skeleton-loader skeleton-text mb-2" style={{ height: '1.25rem', width: '40%' }}></div>
                <div className="skeleton-loader skeleton-text mb-1" style={{ height: '1rem', width: '90%' }}></div>
                <div className="skeleton-loader skeleton-text mb-1" style={{ height: '1rem', width: '85%' }}></div>
                <div className="skeleton-loader skeleton-text" style={{ height: '1rem', width: '80%' }}></div>
            </div>

        </div>
    )
}

export default ProductCartLoadingSkeleton