import React from "react";

const Button = ({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  disabled = false,
  onClick,
  type = "button",
  className = "",
  icon: Icon,
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-coral-500 hover:bg-coral-600 text-white shadow-sm hover:shadow-md",
    secondary:
      "bg-white hover:bg-slate-warm-50 text-slate-warm-700 border-2 border-slate-warm-200 hover:border-slate-warm-300",
    ghost: "bg-transparent hover:bg-slate-warm-100 text-slate-warm-700",
    danger: "bg-red-500 hover:bg-red-600 text-white shadow-sm hover:shadow-md",
    success:
      "bg-teal-500 hover:bg-teal-600 text-white shadow-sm hover:shadow-md",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${widthClass} ${className}`}
    >
      {Icon && <Icon className="w-5 h-5 mr-2" />}
      {children}
    </button>
  );
};

export default Button;
