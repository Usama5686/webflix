// components/AccordionItem.tsx
"use client";
import type { ReactNode } from "react";

interface AccordionItemProps {
  title: string;
  content: ReactNode;
  isOpen: boolean; // Now received as a prop
  onToggle: () => void; // Function to call when toggled
}

const AccordionItem = ({
  title,
  content,
  isOpen,
  onToggle,
}: AccordionItemProps) => {
  return (
    <div className="mb-2 bg-[#2f2f2f] text-white">
      <button
        className="flex w-full items-center justify-between p-4 focus:outline-none cursor-pointer hover:bg-[#414141] transition-colors duration-300 h-[72] lg:h-[84] lg:px-6"
        onClick={onToggle} // Call the parent's onToggle handler
      >
        <span className="text-lg font-medium">{title}</span>
        <svg
          className={`h-6 w-6 transform transition-transform duration-300 ${
            isOpen ? "rotate-45" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 4v16m8-8H4"
          ></path>
        </svg>
      </button>
      {isOpen && (
        <div className="px-4 py-4">
          <p className="text-white ">{content}</p>
        </div>
      )}
    </div>
  );
};

export default AccordionItem;
