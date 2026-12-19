interface CrayonUnderlineProps {
  className?: string;
}

const CrayonUnderline = ({ className = "w-36 h-3" }: CrayonUnderlineProps) => {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 12"
      fill="none"
      className={className}
    >
      <path
        d="M3 8.5C58 3.5 142 2.5 217 7"
        stroke="#C67B66"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
};

export default CrayonUnderline;
