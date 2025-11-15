import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = false,
}: CardProps) {
  return (
    <div
      className={`
        rounded-lg border border-gray-200 bg-white p-6 shadow-sm
        dark:border-gray-800 dark:bg-gray-900
        ${hover ? "transition-shadow hover:shadow-md" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}
