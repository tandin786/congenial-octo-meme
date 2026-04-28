import Link from "next/link";

export default function Button({ href, children, variant = "primary", className = "" }) {
  const base =
    "px-6 py-2 rounded-lg font-semibold inline-block transition-all duration-150 cursor-pointer hover:-translate-y-1 active:translate-y-[2px]";

  const styles = {
    primary:
      "bg-white text-black shadow-[0_4px_0_#d1d5db] hover:shadow-[0_6px_0_#d1d5db] active:shadow-[0_2px_0_#d1d5db]",
    outline:
      "border border-white text-white shadow-[0_4px_0_rgba(255,255,255,0.3)] hover:shadow-[0_6px_0_rgba(255,255,255,0.5)] active:shadow-[0_2px_0_rgba(255,255,255,0.2)]",
    pink:
      "bg-pink-500 text-white shadow-[0_4px_0_#be185d] hover:shadow-[0_6px_0_#be185d] active:shadow-[0_2px_0_#be185d]",
  };

  return (
    <Link href={href} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </Link>
  );
}