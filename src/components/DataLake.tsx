'use client';

import React, { useState } from 'react';
import { PricingIntelligence, PricingRecord } from '../services/marketData';
import DataWarehouse, { WarehouseResponse } from './DataWarehouse';

interface DataLakeProps {
  data: PricingIntelligence | null;
  isLoading: boolean;
  tokensUsed?: number | null;
  estimatedCost?: number | null;
}

function getDomainFromUrl(url: string) {
  try {
    const u = new URL(url.startsWith('http') ? url : `https://${url}`);
    return u.hostname.replace('www.', '');
  } catch (e) {
    return url;
  }
}

function PricingTable({ title, records, projectName }: { title: string, records: PricingRecord[], projectName: string }) {
  return (
    <div className="flex flex-col mt-6 border border-white/10 rounded-xl overflow-hidden bg-black/40">
      <div className="bg-white/5 border-b border-white/10 px-4 py-3 flex justify-between items-center">
        <h3 className="font-semibold text-gray-200">{title}</h3>
        <span className="text-xs px-2.5 py-1 bg-white/10 rounded-full text-gray-400">
          {records.length} Sources
        </span>
      </div>
      <div className="overflow-x-auto custom-scrollbar">
        <table className="w-full text-left text-sm text-gray-300">
          <thead className="bg-black/60 text-gray-400 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-6 py-4 font-medium min-w-[200px]">Subject Project Name</th>
              <th className="px-6 py-4 font-medium min-w-[150px]">Portal</th>
              <th className="px-6 py-4 font-medium min-w-[120px]">Area Type</th>
              <th className="px-6 py-4 font-medium min-w-[140px]">Price range per sqft</th>
              <th className="px-6 py-4 font-medium">Remarks</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {records.map((record, index) => {
              const domain = getDomainFromUrl(record.source_url);
              return (
                <tr key={index} className="hover:bg-white/5 transition-colors">
                  <td className="px-6 py-5 align-top">
                    <span className="text-gray-200">{projectName}</span>
                  </td>
                  <td className="px-6 py-5 align-top">
                    <span className="text-gray-200">{record.portal}</span>
                  </td>
                  <td className="px-6 py-5 align-top">
                    <span className="text-gray-300 font-medium">{record.area_type || '-'}</span>
                  </td>
                  <td className="px-6 py-5 align-top">
                    <span className="text-white font-mono">{record.rate || record.price_range || '-'}</span>
                  </td>
                  <td className="px-6 py-5 align-top max-w-sm">
                    <p className="text-gray-400 mb-3 leading-relaxed">{record.evidence}</p>
                    {record.source_url && (
                      <a 
                        href={record.source_url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-xs text-gray-300 transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
                        {domain}
                      </a>
                    )}
                  </td>
                </tr>
              );
            })}
            {records.length === 0 && (
              <tr>
                <td colSpan={7} className="px-6 py-12 text-center text-gray-500">
                  No pricing intelligence could be extracted.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function DataLake({ data, isLoading, tokensUsed, estimatedCost }: DataLakeProps) {
  const [isVetting, setIsVetting] = useState(false);
  const [warehouseData, setWarehouseData] = useState<WarehouseResponse | null>(null);
  const [vettingError, setVettingError] = useState<string | null>(null);

  const handleCreateWarehouse = async () => {
    try {
      setIsVetting(true);
      setVettingError(null);
      
      const res = await fetch('http://localhost:8000/api/create_warehouse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
      });
      
      if (!res.ok) {
        const errData = await res.json().catch(() => null);
        throw new Error(errData?.detail || 'Failed to create data warehouse');
      }
      
      const finalData = await res.json();
      setWarehouseData(finalData);
    } catch (err: any) {
      console.error(err);
      setVettingError(err.message);
    } finally {
      setIsVetting(false);
    }
  };

  // We removed the early return for warehouseData to render it below instead.
  if (isLoading) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 h-full flex flex-col items-center justify-center min-h-[500px]">
        <div className="relative flex justify-center items-center">
          <div className="absolute animate-ping inline-flex h-12 w-12 rounded-full bg-blue-400 opacity-20"></div>
          <div className="relative inline-flex rounded-full h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-500 items-center justify-center">
            <svg className="w-6 h-6 text-white animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
        </div>
        <p className="mt-4 text-gray-400 font-medium tracking-wide">Gathering Pricing Intelligence...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 h-full flex flex-col items-center justify-center min-h-[500px]">
        <div className="w-16 h-16 mb-4 rounded-full bg-white/5 flex items-center justify-center">
          <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>
        </div>
        <p className="text-gray-500">Awaiting inputs to build the Pricing Intelligence Report</p>
      </div>
    );
  }

  const totalSources = data.openai_intelligence.length + data.gemini_intelligence.length;
  const cumulativeTokens = (tokensUsed || 0) + (warehouseData?.tokens_used || 0);

  return (
    <div className="flex flex-col gap-8 h-full">
      <div className="bg-[#0f0f0f] border border-white/10 rounded-2xl flex flex-col h-full max-h-[800px] overflow-hidden shadow-2xl relative shrink-0">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-cyan-400"></div>
      <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5 backdrop-blur-sm">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
          Pricing Intelligence Report - {data.project_name}
        </h2>
        <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold border border-blue-500/30">
          {totalSources} Total Sources
        </span>
      </div>
      
      {vettingError && (
        <div className="bg-red-500/10 px-6 py-3 border-b border-red-500/20 text-sm text-red-400">
          Error: {vettingError}
        </div>
      )}

      <div className="bg-black/40 px-6 py-4 border-b border-white/10 flex justify-between items-center">
        <p className="text-sm text-gray-400">Data is currently in raw Lake state. Review and vet before warehouse promotion.</p>
        <button
          onClick={handleCreateWarehouse}
          disabled={isVetting}
          className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors disabled:opacity-50 flex items-center gap-2"
        >
          {isVetting ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Processing Outliers & Summarizing...
            </>
          ) : (
            'Create Data Warehouse'
          )}
        </button>
      </div>
      
      {(cumulativeTokens > 0) && (
        <div className="bg-gray-900/50 px-6 py-2 border-b border-white/5 flex justify-between text-xs text-gray-400 font-mono">
          <span>Cumulative Tokens Used: <span className="text-blue-400">{cumulativeTokens}</span></span>
          {estimatedCost !== null && estimatedCost !== undefined && (
            <span>OpenAI Data Lake Cost: <span className="text-green-400">${estimatedCost.toFixed(4)}</span></span>
          )}
        </div>
      )}

      <div className="overflow-y-auto w-full custom-scrollbar flex-1 p-6 space-y-2">
        <PricingTable 
          title="OpenAI Search Results" 
          records={data.openai_intelligence} 
          projectName={data.project_name} 
        />
        
        <PricingTable 
          title="Groq Search Results" 
          records={data.gemini_intelligence} 
          projectName={data.project_name} 
        />
      </div>
      </div>

      {warehouseData && (
        <div className="shrink-0" id="data-warehouse-section">
          <DataWarehouse data={warehouseData} projectName={data.project_name} onBack={() => setWarehouseData(null)} />
        </div>
      )}
    </div>
  );
}
