import type { ReactNode } from "react";

interface CrayonWindowBarProps {
  children?: ReactNode;
  className?: string;
}

const CrayonWindowBar = ({
  children,
  className = "px-3.5 py-2"
}: CrayonWindowBarProps) => {
  return (
    <div
      className={`crayon-hatch-bar border-b border-[#8C8376]/75 dark:border-gray-700 flex items-center gap-1.5 ${className}`}
    >
      <span className="w-2.5 h-2.5 rounded-full bg-[#D96B52] border border-black/25" />
      <span className="w-2.5 h-2.5 rounded-full bg-[#E5B852] border border-black/25" />
      <span className="w-2.5 h-2.5 rounded-full bg-[#6BA370] border border-black/25" />
      {children}
    </div>
  );
};

export default CrayonWindowBar;
