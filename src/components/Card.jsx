import React from "react";

const Card = ({
  children,
  hover = false,
  padding = true,
  className = "",
  onClick,
}) => {
  const baseStyles = "card";
  const hoverStyles = hover ? "card-hover cursor-pointer" : "";
  const paddingClass = padding ? "" : "p-0";

  return (
    <div
      className={`${baseStyles} ${hoverStyles} ${paddingClass} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Card;
