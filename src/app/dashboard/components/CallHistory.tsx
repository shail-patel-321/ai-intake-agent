'use client';

import React, { useState, useEffect } from 'react';

type CallLog = {
  receivedAt: string;
  callSid: string;
  summary: string;
  transcript: string;
};

export default function CallHistory() {
  const [logs, setLogs] = useState<CallLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      setIsLoading(true);
      try {
        const response = await fetch('/api/get-call-logs');
        if (response.ok) {
          const data = await response.json();
          setLogs(data);
        }
      } finally {
        setIsLoading(false);
      }
    };
    fetchLogs();
  }, []);

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold mb-4">Call History</h2>
      <div className="bg-white shadow-md rounded">
        <ul className="divide-y divide-gray-200">
          {isLoading ? (
            <li className="p-4 text-center">Loading call logs...</li>
          ) : logs.length > 0 ? (
            logs.map((log) => (
              <li key={log.callSid + log.receivedAt} className="p-4">
                <p className="font-semibold text-gray-800">Call on: {new Date(log.receivedAt).toLocaleString()}</p>
                <p className="text-sm text-gray-500">SID: {log.callSid}</p>
                <p className="mt-2 text-gray-700"><span className="font-bold">Summary:</span> {log.summary}</p>
              </li>
            ))
          ) : (
            <li className="p-4 text-center text-gray-500">No call logs found.</li>
          )}
        </ul>
      </div>
    </div>
  );
}