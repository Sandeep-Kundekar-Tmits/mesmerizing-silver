import React from "react";
import Link from "next/link";

const LogoImage = ({ logo }) => {
  return (
    <Link href="/" className="d-inline-block">
      <img
        src={`/assets/images/icon/${logo || "logo.png"}`}
        alt="Company Logo"
        className="img-fluid"
        style={{
          width: 'clamp(100px, 15vw, 160px)', // Responsive width with min/max
          height: 'auto', // Maintain aspect ratio
          maxHeight: '85px', // Maximum height
          objectFit: 'contain', // Ensure proper scaling
          transition: 'width 0.3s ease' // Smooth resizing
        }}
        loading="lazy" // Lazy loading for better performance
      />
    </Link>
  );
};

export default LogoImage;