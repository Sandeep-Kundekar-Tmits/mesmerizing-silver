import React from "react";

const MasterServiceContent = ({ link, title, service }) => {
  return (
    <div className="service-card bg-light">
      <div className="icon-container" dangerouslySetInnerHTML={{ __html: link }} />
      <div className="content-wrapper">
        <h3 className="service-title">{title}</h3>
        <p className="service-description">{service}</p>
      </div>
    </div>
  );
};

export default MasterServiceContent;