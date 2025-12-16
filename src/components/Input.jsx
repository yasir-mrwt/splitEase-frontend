import React from "react";

const Input = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  required = false,
  disabled = false,
  fullWidth = true,
  icon: Icon,
  min,
  max,
  step,
  className = "",
}) => {
  const inputId = `input-${Math.random().toString(36).substr(2, 9)}`;

  return (
    <div className={`${fullWidth ? "w-full" : ""} ${className}`}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-slate-warm-700 mb-2"
        >
          {label}
          {required && <span className="text-coral-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        {Icon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-warm-400">
            <Icon className="w-5 h-5" />
          </div>
        )}

        <input
          id={inputId}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          min={min}
          max={max}
          step={step}
          className={`
            input-field
            ${Icon ? "pl-12" : ""}
            ${error ? "border-red-400 focus:ring-red-400" : ""}
            ${disabled ? "bg-slate-warm-50 cursor-not-allowed" : ""}
          `}
        />
      </div>

      {error && (
        <p className="mt-2 text-sm text-red-600 animate-slide-down">{error}</p>
      )}
    </div>
  );
};

export default Input;
