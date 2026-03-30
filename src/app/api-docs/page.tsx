'use client';

import { useState } from 'react';

// 1. Define your API structure manually
const API_ROUTES = [
  {
    method: 'GET',
    path: '/api/food',
    description: 'Fetch all food items from the database.',
    body: null,
  },
  {
    method: 'POST',
    path: '/api/food',
    description: 'Add a new food item to the food.',
    body: { name: 'Pasta', description: 'Freshly made', price: 15, quantity: 10, ingredients: ['Flour', 'Eggs'] },
  },
  {
    method: 'GET',
    path: '/api/food/{id}',
    description: 'Get details of a single food item.',
    params: true,
  },
  {
    method: 'DELETE',
    path: '/api/food/{id}',
    description: 'Remove an item from the food.',
    params: true,
  },
];

export default function ManualApiDocs() {
  const [activeTab, setActiveTab] = useState(API_ROUTES[0]);
  const [response, setResponse] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [payload, setPayload] = useState('');
  const [paramId, setParamId] = useState('');

  // 2. The "Simulation" logic
  const handleTest = async () => {
    setLoading(true);
    setResponse(null);

    let url = activeTab.path;
    if (activeTab.params) {
      url = url.replace('{id}', paramId || '12345'); // Fallback for visual testing
    }

    try {
      const options: RequestInit = {
        method: activeTab.method,
        headers: { 'Content-Type': 'application/json' },
      };

      if (activeTab.method === 'POST' || activeTab.method === 'PUT') {
        options.body = payload || JSON.stringify(activeTab.body);
      }

      const res = await fetch(url, options);
      const data = await res.json();
      setResponse(data);
    } catch (err) {
      setResponse({ error: "Failed to connect to API. Is the server running?" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col md:flex-row">
      {/* SIDEBAR: Navigation */}
      <aside className="w-full md:w-80 border-r border-zinc-200 dark:border-zinc-800 p-6 flex flex-col gap-2">
        <h1 className="text-xl font-bold mb-6">Food API v1.0</h1>
        {API_ROUTES.map((route) => (
          <button
            key={`${route.method}-${route.path}`}
            onClick={() => {
              setActiveTab(route);
              setResponse(null);
              setPayload(JSON.stringify(route.body, null, 2));
            }}
            className={`flex items-center gap-3 p-3 rounded-lg text-sm transition-all ${
              activeTab.path === route.path && activeTab.method === route.method
                ? 'bg-blue-500 text-white shadow-lg'
                : 'hover:bg-zinc-200 dark:hover:bg-zinc-900'
            }`}
          >
            <span className="font-mono font-bold w-12 text-left">{route.method}</span>
            <span>{route.path}</span>
          </button>
        ))}
      </aside>

      {/* MAIN: Documentation & Console */}
      <main className="flex-1 p-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">{activeTab.method} {activeTab.path}</h2>
            <p className="text-zinc-500">{activeTab.description}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* LEFT: Request Settings */}
            <div className="space-y-6">
              {activeTab.params && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2 opacity-50">Path Parameter (ID)</label>
                  <input
                    type="text"
                    value={paramId}
                    onChange={(e) => setParamId(e.target.value)}
                    placeholder="Enter MongoDB ID..."
                    className="w-full p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md font-mono text-sm"
                  />
                </div>
              )}

              {activeTab.body && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-2 opacity-50">JSON Payload</label>
                  <textarea
                    rows={8}
                    value={payload}
                    onChange={(e) => setPayload(e.target.value)}
                    className="w-full p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md font-mono text-sm"
                  />
                </div>
              )}

              <button
                onClick={handleTest}
                disabled={loading}
                className="w-full bg-zinc-900 dark:bg-zinc-100 dark:text-black text-white p-4 rounded-xl font-bold hover:opacity-90 active:scale-95 transition-all disabled:opacity-50"
              >
                {loading ? 'Executing...' : 'Run Simulation'}
              </button>
            </div>

            {/* RIGHT: Response View */}
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider opacity-50">Server Response</label>
              <div className="min-h-[300px] p-4 bg-zinc-900 text-green-400 rounded-xl font-mono text-sm overflow-x-auto shadow-inner border border-zinc-800">
                {response ? (
                  <pre>{JSON.stringify(response, null, 2)}</pre>
                ) : (
                  <span className="text-zinc-600 italic">No request sent yet...</span>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}