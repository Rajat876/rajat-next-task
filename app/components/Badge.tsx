export default function Badge({ label, variant = "gray" }: { label: string; variant?: "purple" | "red" | "gray" }) {
  const base = "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium";
  const colors: Record<string, string> = {
    purple: "bg-violet-100 text-violet-800",
    red: "bg-red-100 text-red-800",
    gray: "bg-gray-100 text-gray-800",
  };
  return <span className={`${base} ${colors[variant] ?? colors.gray}`}>{label}</span>;
}
