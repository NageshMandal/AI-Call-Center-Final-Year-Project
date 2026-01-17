'use client';

import { useState } from 'react';
import customers from '@/utilites/bookingDetails';
import ContactList from './ContactList';
import ChatWindow from './ChatWindow';

export default  function ChatLayout ({data, conversation}) {
  // console.log({conversation})
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  // console.log({selectedCustomer})
  return (
    <div className="flex h-screen">
      <ContactList
        customers={conversation}
        onSelectCustomer={setSelectedCustomer}
        selectedId={conversation?.conversation_id}
      />
      <ChatWindow customer={selectedCustomer} />
    </div>
  );
}
