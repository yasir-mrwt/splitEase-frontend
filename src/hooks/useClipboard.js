import { useState } from "react";

/**
 * Custom hook for clipboard operations
 * @returns {Object} Hook state and functions
 */
export const useClipboard = () => {
  const [copied, setCopied] = useState(false);

  const copyToClipboard = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);

      return true;
    } catch (err) {
      console.error("Failed to copy:", err);

      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();

      try {
        document.execCommand("copy");
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        return true;
      } catch (err) {
        console.error("Fallback copy failed:", err);
        return false;
      } finally {
        document.body.removeChild(textArea);
      }
    }
  };

  return { copied, copyToClipboard };
};
