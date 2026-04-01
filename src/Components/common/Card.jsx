import React from "react";

const Card = ({ children, className = "" }) => {
  return (
    <div className={`card chart-container bg-slate-900 border border-slate-700 rounded-xl p-4 ${className}`}>
      {children}
    </div>
  );
};

export default Card;