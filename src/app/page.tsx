'use client';

import { useState } from 'react';
import InputForm from '@/components/InputForm';
import DataLake from '@/components/DataLake';
import Summary from '@/components/Summary';
import { DataLakeData, analyzeMarketData } from '@/services/marketData';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [dataLake, setDataLake] = useState<DataLakeData | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [tokensUsed, setTokensUsed] = useState<number | null>(null);
  const [estimatedCost, setEstimatedCost] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (projectName: string, location: string) => {
    try {
      setIsLoading(true);
      setError(null);
      setDataLake(null);
      setSummary(null);
      setTokensUsed(null);
      setEstimatedCost(null);

      // Call the FastAPI backend
      const response = await analyzeMarketData(projectName, location);
      
      setDataLake(response.dataLake);
      setSummary(response.summary);
      setTokensUsed(response.tokens_used);
      setEstimatedCost(response.estimated_cost);

    } catch (err: any) {
      console.error(err);
      setError(err.message || 'An unexpected error occurred during analysis.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white selection:bg-purple-500/30">
      <InputForm onSubmit={handleFormSubmit} isLoading={isLoading} />
      
      <main className="max-w-7xl mx-auto p-6 mt-6">
        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 flex items-center gap-3">
            <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            <p>{error}</p>
          </div>
        )}
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
          <div className="flex-1">
            <DataLake data={dataLake} isLoading={isLoading && !dataLake} tokensUsed={tokensUsed} estimatedCost={estimatedCost} />
          </div>
          <div className="flex-1">
            <Summary summary={summary} isLoading={isLoading && !summary} />
          </div>
        </div>
      </main>
    </div>
  );
}
