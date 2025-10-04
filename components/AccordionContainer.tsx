// components/AccordionContainer.tsx
"use client";
import { useState, ReactNode } from "react";
import AccordionItem from "./AccordionItem";

interface AccordionSection {
  id: string; // A unique identifier for each section
  title: string;
  content: ReactNode;
}

interface AccordionContainerProps {
  sections: AccordionSection[];
}

const AccordionContainer = ({ sections }: AccordionContainerProps) => {
  const [openSectionId, setOpenSectionId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setOpenSectionId(openSectionId === id ? null : id);
  };

  return (
    <div>
      {sections.map((section) => (
        <AccordionItem
          key={section.id}
          title={section.title}
          content={section.content}
          isOpen={openSectionId === section.id} // Pass current open state
          onToggle={() => handleToggle(section.id)} // Pass the toggle handler
        />
      ))}
    </div>
  );
};

export default AccordionContainer;
