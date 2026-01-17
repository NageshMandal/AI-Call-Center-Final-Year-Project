'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import ChatLayout from './components/ChatLayout';
import { getAllData } from '../queries/chat';
import NavBar from '@/component/NavBar';

const Page = () => {
  const router = useRouter();
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      router.push('/login');
    } else {
      // fetch conversations only if token exists
      getAllData()
        .then((res) => {
          setConversations(res.conversations);
          setLoading(false);
        })
        .catch((err) => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-600">
        Loading...
      </div>
    );
  }

  return (
    <div>
      <NavBar/>
      <ChatLayout conversation={conversations} />
    </div>
  );
};

export default Page;
