import React from "react";
const CoinIcon = ({ sym, color }) => {
  return (
    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${color}`}>
      {sym.slice(0, 2)}
    </div>
  );
};

export default CoinIcon;