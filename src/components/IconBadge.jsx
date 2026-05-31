export default function IconBadge({ label, children }) {
  return (
    <span
      aria-label={label}
      className="w-10 h-10 rounded-sm bg-[#08345f] text-white flex items-center justify-center font-black text-sm shrink-0 border-b-4 border-[#f7b731]"
    >
      {children}
    </span>
  );
}
