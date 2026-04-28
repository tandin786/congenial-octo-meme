import Link from "next/link";
export default function Input({ type = "text", placeholder }) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="w-full mb-3 px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-pink-400 transition-all"
    />
  );
}