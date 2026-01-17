export default function ChatInput() {
  return (
    <div className="mt-6 flex items-center gap-2">
      <input
        type="text"
        placeholder="Type a message..."
        className="flex-1 p-3 rounded-xl border border-gray-300 text-sm"
      />
      <button className="bg-purple-700 p-2 rounded-full text-white hover:bg-purple-800">
        ▶
      </button>
    </div>
  );
}
