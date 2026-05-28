export default function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-xl transition"
    >
      {children}
    </button>
  );
}