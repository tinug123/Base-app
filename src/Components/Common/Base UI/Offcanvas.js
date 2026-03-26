import React from "react";

const Offcanvas = ({
  id,
  label,
  position = "top", // Default to top position
  content,
}) => {
  const positionClass = `offcanvas-${position}`; // Dynamically set the position class

  return (
    
    <div
      className={`offcanvas ${positionClass}`}
      tabIndex="-1"
      id={id}
      aria-labelledby={`${id}Label`}
    >
      <div className="offcanvas-header">
        <h5 id={`${id}Label`}>{label}</h5>
        <button
          type="button"
          className="btn-close text-reset"
          data-bs-dismiss="offcanvas"
          aria-label="Close"
        ></button>
      </div>

      <div className="offcanvas-body">{content}</div>
    </div>
  );
};

export default Offcanvas;
