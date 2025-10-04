// ReasonContainer.tsx
import React from "react";

interface ParentProps {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  details: string;
}

const ReasonContainer: React.FC<ParentProps> = ({
  icon: IconComponent,
  title,
  details,
}) => {
  return (
    <div className="flex flex-col space-y-6 rounded-xl bg-gradient-to-br from-blue-950 to-zinc-900 px-4 pt-6">
      <div className="flex flex-1 flex-col items-start justify-center space-y-5">
        <p className="WebFlix-subheading">{title}</p>
        <p className="WebFlix-text">{details}</p>
      </div>
      <div className="mt-14 mb-3 self-end">
        <IconComponent />
      </div>
    </div>
  );
};

export default ReasonContainer;
