export default function IconBadge({ label, children }) {
  return (
    <span
      aria-label={label}
      className="w-10 h-10 rounded bg-blue-50 text-blue-900 flex items-center justify-center font-black text-sm shrink-0"
    >
      {children}
    </span>
  );
}
