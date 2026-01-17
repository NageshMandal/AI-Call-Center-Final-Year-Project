"use client";

import Image from 'next/image';
import React from 'react';
import hotelConversations from '../../../utilites/bookingDetails';

const ChatPage = () => {
  const conversation = hotelConversations[0];


  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-gradient-to-br from-[#f8fafc] via-[#eef2f7] to-[#dbeafe]">
      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-3xl border border-gray-200">
        {/* Header */}
        <div className="flex items-center gap-4 mb-6">
          <Image
            src="/hotel.png"
            alt="Hotel"
            width={60}
            height={60}
            className="rounded-xl border border-gray-300"
          />
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Final Year Project</h1>
            <p className="text-sm text-gray-500">Hotel Booking AI Assistant</p>
          </div>
        </div>

        {/* Booking Info */}
        <div className="mb-6 bg-gray-50 p-4 rounded-xl shadow-inner">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">🧾 Booking Summary</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-600">
            <p><strong>👤 Guest:</strong> {conversation.userDetails.name}</p>
            <p><strong>📧 Email:</strong> {conversation.userDetails.email}</p>
            <p><strong>📱 Phone:</strong> {conversation.userDetails.phone}</p>
            <p><strong>🏨 Hotel:</strong> {conversation.bookingDetails.hotelName}</p>
            <p><strong>📍 Location:</strong> {conversation.bookingDetails.location}</p>
            <p><strong>🛏 Guests:</strong> {conversation.bookingDetails.numberOfGuests}</p>
            <p><strong>🗓️ Check-in:</strong> {conversation.bookingDetails.checkInDate}</p>
            <p><strong>📆 Check-out:</strong> {conversation.bookingDetails.checkOutDate}</p>
          </div>
        </div>

        {/* Chat Section */}
        <div className="bg-white border border-gray-200 rounded-xl p-4 space-y-3">
          <h2 className="text-md font-semibold text-gray-800 mb-3">💬 Chat Conversation</h2>
          {conversation.messages.map((msg, index) => (
            <div
              key={index}
              className={`w-fit max-w-[80%] px-4 py-2 text-sm rounded-xl ${
                msg.role === 'user'
                  ? 'ml-auto bg-blue-100 text-right shadow-sm'
                  : 'bg-gray-100 text-left shadow-sm'
              }`}
            >
              <p>
                <strong>{msg.role === 'user' ? 'You' : 'Agent'}:</strong> {msg.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatPage;
