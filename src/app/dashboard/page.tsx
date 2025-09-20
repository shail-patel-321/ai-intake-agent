'use client';

import React, { useState, useEffect, useCallback } from 'react';
import BotForm from './components/BotForm';
import CallHistory from './components/CallHistory';

type Bot = {
  uid: string;
  name: string;
  prompt: string; // Add prompt to the type to pass it to the form
};

export default function DashboardPage() {
  const [bots, setBots] = useState<Bot[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingBot, setEditingBot] = useState<Bot | null>(null);

  const fetchBots = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/get-bots');
      if (response.ok) {
        const data = await response.json();
        setBots(data.bots || []);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBots();
  }, [fetchBots]);

  const handleDelete = async (uid: string) => {
    if (!window.confirm('Are you sure you want to delete this bot?')) return;
    try {
      await fetch('/api/delete-bot', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ uid }),
      });
      fetchBots();
    } catch (error) {
      alert(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  };

  const handleEdit = (bot: Bot) => {
    setEditingBot(bot);
    setShowForm(true);
  };
  
  const handleCreate = () => {
    setEditingBot(null);
    setShowForm(true);
  };
  
  const handleFormFinished = () => {
    setShowForm(false);
    setEditingBot(null);
    fetchBots();
  };

  return (
    <>
      {showForm && <BotForm onFinished={handleFormFinished} initialData={editingBot} />}
      
      <main className="container mx-auto p-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Your AI Bots</h1>
          <button onClick={handleCreate} className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
            + Create New Bot
          </button>
        </div>

        <div className="bg-white shadow-md rounded">
          <ul className="divide-y divide-gray-200">
            {isLoading ? <li className="p-4 text-center">Loading...</li> : bots.map((bot) => (
                <li key={bot.uid} className="p-4 flex justify-between items-center hover:bg-gray-50">
                  <div>
                    <p className="font-semibold">{bot.name}</p>
                    <p className="text-sm text-gray-500">UID: {bot.uid}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => handleEdit(bot)} className="bg-yellow-500 hover:bg-yellow-700 text-white font-bold py-1 px-3 rounded text-sm">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(bot.uid)} className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded text-sm">
                      Delete
                    </button>
                  </div>
                </li>
            ))}
          </ul>
        </div>
        <CallHistory/>
      </main>
    </>
  );
}