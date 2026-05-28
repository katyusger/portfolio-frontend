export default function Card({ title, description }) {
  return (
    <div className="p-6 bg-gray-900 rounded-2xl border border-cyan-500 hover:scale-105 transition">
      <h3 className="text-xl text-white">{title}</h3>
      <p className="text-gray-400 mt-2">{description}</p>
    </div>
  );
}