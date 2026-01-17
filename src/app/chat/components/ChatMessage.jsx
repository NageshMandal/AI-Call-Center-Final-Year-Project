export default function ChatMessage({ from, message, time }) {
  const isUser = from === 'user';
  const isAgent = from === 'agent';

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} px-2`}>
      <div
        className={`max-w-xs px-4 py-3 rounded-2xl text-sm shadow-sm
        ${isUser ? 'bg-[#00FA9A]/20 rounded-br-none' : 'bg-white text-gray-800 rounded-bl-none'} 
        border ${isUser ? 'border-[#00FA9A]/20' : 'border-gray-200'} mb-2`}
      >
        {/* Role indicator */}
       

        {/* Message text */}
        <p className="whitespace-pre-wrap">{message}</p>

        {/* Time */}
        {time && (
          <div className={`text-[10px] mt-1 text-right ${isUser ? 'text-white/60' : 'text-gray-400'}`}>
            {time}
          </div>
        )}
      </div>
    </div>
  );
}
