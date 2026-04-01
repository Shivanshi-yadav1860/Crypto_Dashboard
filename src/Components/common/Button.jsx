import React from "react";

const Button = ({ children, className = "", ...props }) => {
  return (
    <button
      className={`px-4 py-2 rounded-lg text-sm font-medium transition border border-slate-700 bg-slate-800 hover:bg-slate-700 ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;