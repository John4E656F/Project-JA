export function Ornament({ className = "" }: { className?: string }) {
  return (
    <svg className={`mx-auto my-[18px] block h-[18px] w-[120px] text-gold ${className}`} viewBox="0 0 120 18" aria-hidden="true">
      <path d="M2 9h40M78 9h40" stroke="currentColor" strokeWidth="1" />
      <path d="M60 2l5 7-5 7-5-7z" fill="currentColor" />
      <circle cx="47" cy="9" r="2" fill="currentColor" />
      <circle cx="73" cy="9" r="2" fill="currentColor" />
    </svg>
  );
}
