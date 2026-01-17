"use client";

import ChatMessage from "./ChatMessage";

export default function ChatWindow({ customer }) {
  if (!customer) {
    return (
      <div className="flex-1 bg-gray-50 p-6 rounded-tr-3xl rounded-br-3xl flex items-center justify-center text-gray-400 text-lg">
        Select a customer to view messages
      </div>
    );
  }

  return (
    <div className="flex-1 bg-green-50 p-6 rounded-tr-3xl rounded-br-3xl flex flex-col justify-between">
      <div>
        {/* Header */}
       {/* Conversation History Heading */}
<div className="bg-[#00FA9A]/20 border-l-4 border-[#00FA9A] text-[#006644] px-4 py-2 rounded-md mb-3">
  <h3 className="text-md font-semibold">🗨️ Conversation History</h3>
</div>

        <div className="flex items-center gap-2 mb-4">
         

          <div className="bg-[#00FA9A] text-white p-2 rounded-full">🤖</div>
          <span className="font-semibold text-lg text-gray-800">{customer.name}</span>
          <span className="ml-auto text-xs text-gray-500">{customer.timestamp}</span>
        </div>

       
        {/* Chat Messages */}
        <div className="space-y-3">
          <div className="overflow-y-auto max-h-[500px] pr-2 hide-scrollbar">
            {customer.transcript.map((msg, idx) => (
              <ChatMessage key={idx} from={msg.role} message={msg.message} />
            ))}
          </div>

          <hr className="my-4 border-gray-300" />

          {/* Booking Summary */}
          <div className="w-2xs mt-4 bg-white p-4 rounded-xl shadow-sm border border-gray-200">
            <p className="font-semibold mb-1 text-[#00FA9A]">📄 Booking Summary</p>
            <p className="text-sm text-gray-700">
              <strong>Location:</strong> {customer.location}
            </p>
            <p className="text-sm text-gray-700">
              <strong>Room:</strong> {customer.roomType} – {customer.roomPrice}
            </p>
            <p className="text-sm text-gray-700">
              <strong>Stay:</strong> {customer.checkIn} to {customer.checkOut}
            </p>
            <p className="text-sm text-gray-700">
              <strong>Contact:</strong> {customer.phone}
            </p>
          </div>
        </div>
      </div>

      {/* Input Field */}
      {/* <ChatInput /> */}
    </div>
  );
}
