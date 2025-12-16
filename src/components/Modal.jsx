import React, { useEffect } from "react";
import { X } from "lucide-react";

const Modal = ({ isOpen, onClose, title, children, size = "md" }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizes = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          className="fixed inset-0 bg-slate-warm-900/30 backdrop-blur-sm transition-opacity animate-fade-in"
          onClick={onClose}
        />

        <div className={`relative w-full ${sizes[size]} animate-scale-in`}>
          <div className="card shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-slate-warm-900">
                {title}
              </h2>

              <button
                onClick={onClose}
                className="text-slate-warm-400 hover:text-slate-warm-600 transition-colors p-1 hover:bg-slate-warm-100 rounded-lg"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div>{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
