import React from "react";
import { ButtonProps } from "@/interfaces";

const Button: React.FC<ButtonProps> = ({ title, size = "medium", shape = "rounded-md" }) => {
  // styles dynamiques pour la taille
  let sizeClasses = "";
  if (size === "small") sizeClasses = "px-3 py-1 text-sm";
  if (size === "medium") sizeClasses = "px-4 py-2 text-base";
  if (size === "large") sizeClasses = "px-6 py-3 text-lg";

  // on combine les classes
  const classes = `bg-blue-600 text-white ${sizeClasses} ${shape}`;

  return (
    <button className={classes}>
      {title}
    </button>
  );
};

export default Button;

