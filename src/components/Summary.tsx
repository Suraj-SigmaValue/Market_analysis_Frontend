'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';

interface SummaryProps {
  summary: string | null;
  isLoading: boolean;
}

export default function Summary({ summary, isLoading }: SummaryProps) {
  if (isLoading) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 h-full flex flex-col items-center justify-center min-h-[500px]">
        <div className="relative flex justify-center items-center mb-4">
          <div className="absolute animate-pulse inline-flex h-16 w-16 rounded-full bg-purple-500 opacity-20"></div>
          <svg className="w-8 h-8 text-purple-400 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
        </div>
        <p className="text-purple-400 font-medium tracking-wide">AI is analyzing the market data...</p>
        <p className="text-xs text-gray-500 mt-2">Connecting to OpenAI...</p>
      </div>
    );
  }

  if (!summary) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 h-full flex flex-col items-center justify-center min-h-[500px]">
        <div className="w-16 h-16 mb-4 rounded-full bg-white/5 flex items-center justify-center">
          <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
        </div>
        <p className="text-gray-500 text-center max-w-sm">
          Summary insights will appear here once the Data Lake is populated.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-purple-900/20 to-black/40 border border-purple-500/20 rounded-2xl flex flex-col h-full max-h-[800px] overflow-hidden shadow-2xl relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>
      <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5 backdrop-blur-sm">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          AI Market Summary
        </h2>
        <span className="flex h-3 w-3 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
        </span>
      </div>
      
      <div className="p-6 overflow-y-auto custom-scrollbar flex-1 prose prose-invert prose-purple max-w-none">
        <ReactMarkdown
          components={{
            h1: ({node, ...props}) => <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mt-6 mb-4" {...props} />,
            h2: ({node, ...props}) => <h2 className="text-xl font-semibold text-white mt-8 mb-4 border-b border-white/10 pb-2" {...props} />,
            h3: ({node, ...props}) => <h3 className="text-lg font-medium text-purple-300 mt-6 mb-3" {...props} />,
            p: ({node, ...props}) => <p className="text-gray-300 leading-relaxed mb-4" {...props} />,
            ul: ({node, ...props}) => <ul className="list-disc list-inside text-gray-300 mb-4 space-y-2" {...props} />,
            li: ({node, ...props}) => <li className="text-gray-300" {...props} />,
            strong: ({node, ...props}) => <strong className="text-white font-semibold bg-purple-500/20 px-1 rounded" {...props} />,
            a: ({node, ...props}) => <a target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 underline" {...props} />,
          }}
        >
          {summary}
        </ReactMarkdown>
      </div>
    </div>
  );
}
