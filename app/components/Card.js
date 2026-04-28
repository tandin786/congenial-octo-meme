import Link from "next/link";
export default function Card({ title, children }) {
  return (
    <div className="bg-white/90 backdrop-blur-md text-black p-6 rounded-2xl shadow-lg max-w-sm text-center 
    hover:-translate-y-1 hover:shadow-2xl transition-all duration-200">
      
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      {children}
    </div>
  );
}