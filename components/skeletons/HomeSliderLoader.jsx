import React from "react";

const SkeletonLoader = () => {
    return (
        <div
            style={{
                width: "100%",
                height: "350px",
                position: "relative",
                backgroundColor: "#f0f0f0",
                overflow: "hidden"
            }}
        >
            <div 
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    background: `
                        linear-gradient(
                            90deg,
                            rgba(255, 255, 255, 0) 0%,
                            rgba(255, 255, 255, 0.3) 50%,
                            rgba(255, 255, 255, 0) 100%
                        )
                    `,
                    animation: "shimmer 2s infinite linear",
                }}
            />
            <style>{`
                @keyframes shimmer {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(100%); }
                }
            `}</style>
        </div>
    );
};

export default SkeletonLoader;