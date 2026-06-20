'use client';

import React, { useState } from 'react';

interface InputFormProps {
  onSubmit: (projectName: string, location: string, propertyType: string) => void;
  isLoading: boolean;
}

export default function InputForm({ onSubmit, isLoading }: InputFormProps) {
  const [projectName, setProjectName] = useState('');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('flat');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (projectName.trim() && location.trim() && propertyType.trim()) {
      onSubmit(projectName, location, propertyType);
    }
  };

  return (
    <div className="w-full bg-black/40 backdrop-blur-md border-b border-white/10 p-6 shadow-xl z-10 sticky top-0">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-6 tracking-tight">
          Market Analyst
        </h1>
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-6 items-end">
          <div className="flex-1 w-full relative">
            <label htmlFor="projectName" className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
              Project Name
            </label>
            <input
              type="text"
              id="projectName"
              value={projectName}
              onChange={(e) => setProjectName(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
              placeholder="e.g. Cyber City Phase 2"
              required
            />
          </div>
          <div className="flex-1 w-full relative">
            <label htmlFor="location" className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
              Location
            </label>
            <input
              type="text"
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
              placeholder="e.g. Gurgaon, Haryana"
              required
            />
          </div>
          <div className="flex-1 w-full relative">
            <label htmlFor="propertyType" className="block text-xs font-medium text-gray-400 uppercase tracking-wider mb-2">
              Property Type
            </label>
            <select
              id="propertyType"
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all appearance-none"
            >
              <option value="flat" className="bg-gray-900">Flat</option>
              <option value="Shop" className="bg-gray-900">Shop</option>
              <option value="office" className="bg-gray-900">Office</option>
              <option value="villa" className="bg-gray-900">Villa</option>
              <option value="plot" className="bg-gray-900">Plot</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={isLoading || !projectName.trim() || !location.trim()}
            className="w-full md:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-medium rounded-xl px-8 py-3 transition-all transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/25"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Analyzing...
              </span>
            ) : (
              'Generate Analysis'
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
