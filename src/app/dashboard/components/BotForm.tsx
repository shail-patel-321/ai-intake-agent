'use client';

import React, { useState, useEffect } from 'react';

type BotData = {
  uid?: string;
  name: string;
  prompt: string;
};

type BotFormProps = {
  onFinished: () => void;
  initialData?: BotData | null;
};

export default function BotForm({ onFinished, initialData }: BotFormProps) {
  const [botData, setBotData] = useState({ name: '', prompt: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEditMode = !!initialData;

  useEffect(() => {
    if (isEditMode && initialData) {
      setBotData({ name: initialData.name, prompt: initialData.prompt });
    }
  }, [initialData, isEditMode]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setBotData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const url = isEditMode ? '/api/update-bot' : '/api/create-bot';
      const method = isEditMode ? 'PUT' : 'POST';
      const body = isEditMode ? JSON.stringify({ uid: initialData?.uid, ...botData }) : JSON.stringify(botData);

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body,
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'An unknown error occurred');
      
      onFinished();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center">
      <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md">
        <h2 className="text-2xl font-bold mb-4">{isEditMode ? 'Edit Bot' : 'Create New Bot'}</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700 font-bold mb-2">Bot Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={botData.name}
              onChange={handleChange}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
              required
            />
          </div>
          <div className="mb-6">
            <label htmlFor="prompt" className="block text-gray-700 font-bold mb-2">System Prompt</label>
            <textarea
              id="prompt"
              name="prompt"
              value={botData.prompt}
              onChange={handleChange}
              rows={5}
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700"
              required
            />
          </div>
          {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
          <div className="flex items-center justify-end gap-4">
            <button type="button" onClick={onFinished} className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded" disabled={isLoading}>
              Cancel
            </button>
            <button type="submit" className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded" disabled={isLoading}>
              {isLoading ? (isEditMode ? 'Saving...' : 'Creating...') : (isEditMode ? 'Save Changes' : 'Create Bot')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}