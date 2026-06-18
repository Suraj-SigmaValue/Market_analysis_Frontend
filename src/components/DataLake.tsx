'use client';

import React from 'react';
import ReactMarkdown from 'react-markdown';
import { DataLakeData } from '../services/marketData';

interface DataLakeProps {
  data: DataLakeData | null;
  isLoading: boolean;
  tokensUsed?: number | null;
  estimatedCost?: number | null;
}

export default function DataLake({ data, isLoading, tokensUsed, estimatedCost }: DataLakeProps) {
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
        <p className="mt-4 text-gray-400 font-medium tracking-wide">Populating Data Lake Web Tool...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 h-full flex flex-col items-center justify-center min-h-[500px]">
        <div className="w-16 h-16 mb-4 rounded-full bg-white/5 flex items-center justify-center">
          <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>
        </div>
        <p className="text-gray-500">Awaiting inputs to build the Data Lake</p>
      </div>
    );
  }

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl flex flex-col h-full max-h-[800px] overflow-hidden shadow-2xl relative">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-cyan-400"></div>
      <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5 backdrop-blur-sm">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path></svg>
          Data Lake Hub
        </h2>
        <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-semibold border border-blue-500/30">
          {data.amenities.length} Nodes Found
        </span>
      </div>
      
      {(tokensUsed !== undefined && tokensUsed !== null) && (
        <div className="bg-gray-900/50 px-6 py-2 border-b border-white/5 flex justify-between text-xs text-gray-400 font-mono">
          <span>Tokens Used: <span className="text-blue-400">{tokensUsed}</span></span>
          <span>Cost: <span className="text-green-400">${estimatedCost?.toFixed(4)}</span></span>
        </div>
      )}

      <div className="p-6 overflow-y-auto custom-scrollbar flex-1 space-y-6">
        <div>
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Project Coordinates</h3>
          <div className="flex gap-4">
            <div className="bg-black/30 rounded-xl p-3 flex-1 border border-white/5">
              <p className="text-xs text-gray-500 mb-1">Latitude</p>
              <p className="text-white font-mono">{data.lat.toFixed(6)}</p>
            </div>
            <div className="bg-black/30 rounded-xl p-3 flex-1 border border-white/5">
              <p className="text-xs text-gray-500 mb-1">Longitude</p>
              <p className="text-white font-mono">{data.lon.toFixed(6)}</p>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">AI Market Intelligence</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="bg-purple-900/10 border border-purple-500/20 rounded-xl p-4 prose prose-invert prose-sm max-w-none prose-a:text-blue-400">
              <p className="text-xs text-purple-400 font-semibold uppercase mb-2">Employment Hubs / IT Parks</p>
              <ReactMarkdown components={{ a: ({node, ...props}) => <a target="_blank" rel="noopener noreferrer" {...props} /> }}>{data.enrichedData.employment_hubs}</ReactMarkdown>
            </div>
            <div className="bg-purple-900/10 border border-purple-500/20 rounded-xl p-4 prose prose-invert prose-sm max-w-none prose-a:text-blue-400">
              <p className="text-xs text-purple-400 font-semibold uppercase mb-2">Road Connectivity</p>
              <ReactMarkdown components={{ a: ({node, ...props}) => <a target="_blank" rel="noopener noreferrer" {...props} /> }}>{data.enrichedData.road_connectivity}</ReactMarkdown>
            </div>
            <div className="bg-purple-900/10 border border-purple-500/20 rounded-xl p-4 prose prose-invert prose-sm max-w-none prose-a:text-blue-400">
              <p className="text-xs text-purple-400 font-semibold uppercase mb-2">Metros & Amenities</p>
              <ReactMarkdown components={{ a: ({node, ...props}) => <a target="_blank" rel="noopener noreferrer" {...props} /> }}>{data.enrichedData.amenities}</ReactMarkdown>
            </div>
            <div className="bg-purple-900/10 border border-purple-500/20 rounded-xl p-4 prose prose-invert prose-sm max-w-none prose-a:text-blue-400">
              <p className="text-xs text-purple-400 font-semibold uppercase mb-2">Economic & Job Growth</p>
              <ReactMarkdown components={{ a: ({node, ...props}) => <a target="_blank" rel="noopener noreferrer" {...props} /> }}>{data.enrichedData.economic_growth}</ReactMarkdown>
            </div>
            <div className="bg-purple-900/10 border border-purple-500/20 rounded-xl p-4 prose prose-invert prose-sm max-w-none prose-a:text-blue-400">
              <p className="text-xs text-purple-400 font-semibold uppercase mb-2">Demand vs Supply</p>
              <ReactMarkdown components={{ a: ({node, ...props}) => <a target="_blank" rel="noopener noreferrer" {...props} /> }}>{data.enrichedData.demand_supply}</ReactMarkdown>
            </div>
            <div className="bg-blue-900/10 border border-blue-500/20 rounded-xl p-4 prose prose-invert prose-sm max-w-none prose-a:text-blue-400">
              <p className="text-xs text-blue-400 font-semibold uppercase mb-2">Upcoming Infrastructure</p>
              <ReactMarkdown components={{ a: ({node, ...props}) => <a target="_blank" rel="noopener noreferrer" {...props} /> }}>{data.enrichedData.upcoming_infrastructure}</ReactMarkdown>
            </div>
            <div className="bg-blue-900/10 border border-blue-500/20 rounded-xl p-4 prose prose-invert prose-sm max-w-none prose-a:text-blue-400">
              <p className="text-xs text-blue-400 font-semibold uppercase mb-2">Ongoing Projects</p>
              <ReactMarkdown components={{ a: ({node, ...props}) => <a target="_blank" rel="noopener noreferrer" {...props} /> }}>{data.enrichedData.ongoing_projects}</ReactMarkdown>
            </div>
            <div className="bg-teal-900/10 border border-teal-500/20 rounded-xl p-4 prose prose-invert prose-sm max-w-none prose-a:text-teal-400">
              <p className="text-xs text-teal-400 font-semibold uppercase mb-2">Extracted Rates</p>
              <ReactMarkdown components={{ a: ({node, ...props}) => <a target="_blank" rel="noopener noreferrer" {...props} /> }}>{data.enrichedData.extracted_rates || "No data"}</ReactMarkdown>
            </div>
            <div className="bg-teal-900/10 border border-teal-500/20 rounded-xl p-4 prose prose-invert prose-sm max-w-none prose-a:text-teal-400">
              <p className="text-xs text-teal-400 font-semibold uppercase mb-2">Comparable Evidence</p>
              <ReactMarkdown components={{ a: ({node, ...props}) => <a target="_blank" rel="noopener noreferrer" {...props} /> }}>{data.enrichedData.comparable_evidence || "No data"}</ReactMarkdown>
            </div>
          </div>

          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3 mt-6">Collected URLs & Listings</h3>
          <div className="space-y-1 mb-6 text-sm">
            {data.enrichedData.raw_urls_and_listings && data.enrichedData.raw_urls_and_listings.map((item: any, index: number) => {
              let url = typeof item === 'string' ? item : (item?.url || '');
              if (!url) return null;
              if (!url.startsWith('http')) {
                url = 'https://' + url;
              }
              return (
                <div key={index} className="flex items-center gap-2">
                  <span className="text-purple-500/50">•</span>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 truncate">
                    {url}
                  </a>
                </div>
              );
            })}
            {(!data.enrichedData.raw_urls_and_listings || data.enrichedData.raw_urls_and_listings.length === 0) && (
              <p className="text-sm text-gray-500 italic">No URLs collected.</p>
            )}
          </div>

          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Raw Overpass Entities</h3>
          <div className="space-y-3">
            {data.amenities.map((amenity, index) => (
              <div key={index} className="bg-black/20 hover:bg-black/40 transition-colors border border-white/5 rounded-xl p-4 flex justify-between items-center group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center border border-blue-500/20 group-hover:scale-110 transition-transform">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
                  </div>
                  <div>
                    <h4 className="text-white font-medium text-sm">{amenity.name}</h4>
                    <span className="text-xs text-gray-500 capitalize">{amenity.type.replace('_', ' ')}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-blue-400 font-bold text-sm">{amenity.distance}</span>
                  <span className="text-xs text-gray-500 ml-1">km</span>
                </div>
              </div>
            ))}
            {data.amenities.length === 0 && (
              <p className="text-sm text-gray-500 italic">No specific amenities found within radius.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
