'use client';

import React, { useState } from 'react';
import { PricingRecord } from '../services/marketData';

export interface WarehouseResponse {
  valid_records: PricingRecord[];
  removed_records: any[];
  warehouse_summary: string;
  tokens_used?: number;
}

interface DataWarehouseProps {
  data: WarehouseResponse | null;
  projectName?: string;
  onBack: () => void;
}

export default function DataWarehouse({ data, projectName, onBack }: DataWarehouseProps) {
  const [showRemovals, setShowRemovals] = useState(false);

  if (!data) return null;

  const getConfidenceWeight = (conf: string) => {
    const lower = conf?.toLowerCase();
    if (lower === 'high') return 3;
    if (lower === 'medium') return 2;
    return 1;
  };

  const sortedRecords = [...data.valid_records].sort((a, b) => {
    return getConfidenceWeight(b.confidence || '') - getConfidenceWeight(a.confidence || '');
  });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-between items-center bg-black/40 p-6 rounded-xl border border-white/10">
        <div>
          <h2 className="text-2xl font-semibold text-white mb-2">Data Warehouse View</h2>
          <p className="text-gray-400 text-sm max-w-2xl">
            This data has been vetted. Outliers have been removed, and confidence scores have been
            re-assigned based on clustering and proximity.
          </p>
        </div>
        <button
          onClick={onBack}
          className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors text-sm font-medium border border-white/10"
        >
          Back to Data Lake
        </button>
      </div>

      {/* Market Trend Summary removed as requested */}

      <div className="flex flex-col mt-2 border border-white/10 rounded-xl overflow-hidden bg-black/40">
        <div className="bg-white/5 border-b border-white/10 px-4 py-3 flex justify-between items-center">
          <h3 className="font-semibold text-gray-200">Vetted Pricing Records</h3>
          <span className="text-xs px-2.5 py-1 bg-green-500/20 text-green-400 rounded-full">
            {data.valid_records.length} Records
          </span>
        </div>
        
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left text-sm text-gray-300">
            <thead className="bg-black/60 text-gray-400 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4 font-medium min-w-[200px]">Subject Project Name</th>
                <th className="px-6 py-4 font-medium min-w-[150px]">Portal</th>
                <th className="px-6 py-4 font-medium min-w-[120px]">Authenticity Score</th>
                <th className="px-6 py-4 font-medium min-w-[120px]">Final Confidence</th>
                <th className="px-6 py-4 font-medium min-w-[140px]">Carpet Rate (₹/sq ft)</th>
                <th className="px-6 py-4 font-medium">Rationale & Evidence</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {sortedRecords.map((record, index) => {
                const confidence = record.confidence?.toLowerCase() || 'low';
                const confidenceColor = 
                  confidence === 'high' ? 'text-green-400 bg-green-400/10 border-green-400/20' : 
                  confidence === 'medium' ? 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20' : 
                  'text-red-400 bg-red-400/10 border-red-400/20';

                return (
                  <tr key={index} className="hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 align-top">
                      <span className="text-gray-200">{projectName || '-'}</span>
                    </td>
                    <td className="px-6 py-4 align-top">
                      <div className="font-medium text-white">{record.portal}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col items-start relative group">
                        <div 
                          className="text-yellow-400 cursor-help text-lg leading-none" 
                          title={record.website_authenticity_category || 'Unknown rationale'}
                        >
                          ★
                        </div>
                        <span className="font-semibold text-gray-200 mt-1">{record.website_authenticity_score || 'N/A'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col items-start relative group">
                        <span 
                          className={`inline-flex px-2 py-1 rounded-md text-xs font-medium border cursor-help ${confidenceColor}`}
                          title={(record as any).confidence_rationale || 'No rationale provided'}
                        >
                          {record.confidence}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-white">
                      {record.price_range}
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-xs text-gray-500 line-clamp-2 hover:line-clamp-none cursor-pointer transition-all mb-3">
                        {record.evidence}
                      </div>
                      {record.source_url && (
                        <a 
                          href={record.source_url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-xs text-gray-300 transition-colors"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path></svg>
                          {new URL(record.source_url).hostname.replace('www.', '')}
                        </a>
                      )}
                    </td>
                  </tr>
                );
              })}
              {data.valid_records.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500 italic">
                    No valid records found after vetting.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {data.removed_records.length > 0 && (
        <div className="mt-4 border border-red-500/20 rounded-xl overflow-hidden bg-black/40">
          <button 
            onClick={() => setShowRemovals(!showRemovals)}
            className="w-full bg-red-500/5 hover:bg-red-500/10 border-b border-red-500/10 px-4 py-3 flex justify-between items-center transition-colors"
          >
            <h3 className="font-semibold text-red-400 flex items-center gap-2">
              Removed Outliers & Invalid Data
              <span className="text-xs px-2.5 py-0.5 bg-red-500/20 rounded-full">
                {data.removed_records.length}
              </span>
            </h3>
            <span className="text-red-400 text-sm">
              {showRemovals ? 'Hide details ▲' : 'Show details ▼'}
            </span>
          </button>
          
          {showRemovals && (
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-left text-sm text-gray-300">
                <thead className="bg-black/60 text-red-400/70 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="px-6 py-3 font-medium">Portal</th>
                    <th className="px-6 py-3 font-medium">Rate</th>
                    <th className="px-6 py-3 font-medium">Removal Reason</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-red-500/10">
                  {data.removed_records.map((r, i) => (
                    <tr key={i} className="hover:bg-red-500/5">
                      <td className="px-6 py-3 font-medium text-gray-300">{r.portal}</td>
                      <td className="px-6 py-3 text-red-300">{r.price_range || 'N/A'}</td>
                      <td className="px-6 py-3 text-xs text-red-400/80">{r.removal_reason}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
