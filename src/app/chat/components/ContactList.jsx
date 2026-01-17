'use client';

import { getAllUserData } from "@/app/queries/chat";
import { useState } from "react";

export default function ContactList({ customers, onSelectCustomer, selectedId }) {
  const handleCustomerClick = async (cust) => {
    try {
      const data = await getAllUserData(cust.conversation_id);
      onSelectCustomer({
        ...cust,
        transcript: data.transcript || [],
      });
    } catch (err) {
      console.error("Failed to fetch user data:", err);
    }
  };

  
  const logout = () => {
  localStorage.removeItem('token');
  window.location.href = '/login'; // Force redirect to login page
};

  // Define a rotating color palette
  const avatarColors = [
    "#00FA9A", // Mint
    "#1E90FF", // DodgerBlue
    "#FF6347", // Tomato
    "#FFD700", // Gold
    "#9370DB", // MediumPurple
    "#20B2AA", // LightSeaGreen
    "#FF69B4", // HotPink
    "#00CED1", // DarkTurquoise
    "#FFB6C1", // LightPink
  ];

  return (
    <aside className="w-80 h-full bg-gray-100 text-gray-800 p-5 flex flex-col border-r border-gray-300">
     
  

      <div className="my-4">
        <h2 className="text-lg font-semibold tracking-wide text-gray-700">Customer List</h2>
      </div>

      <div className="flex-1 space-y-2 overflow-y-auto hide-scrollbar">
        {customers.map((cust, index) => (
          <div
            key={cust.id}
            onClick={() => handleCustomerClick(cust)}
            className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer transition-colors duration-200 ${
              selectedId === cust.id
                ? 'bg-white border border-blue-400'
                : 'bg-gray-50 hover:bg-gray-200'
            }`}
          >
            {/* Persona Icon with rotating colors */}
            <div
              className="text-white font-bold flex items-center justify-center rounded-full h-10 w-10 text-sm uppercase"
              style={{ backgroundColor: avatarColors[index % avatarColors.length] }}
            >
              {cust.agent_name?.charAt(0)}
            </div>

            <div className="flex-1">
              <p className="text-sm font-medium">{cust.agent_name}</p>
              <p className="text-xs text-gray-500">{cust.phone}</p>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
