export interface Amenity {
  name: string;
  type: string;
  distance: number;
}

export interface EnrichedData {
  employment_hubs: string;
  road_connectivity: string;
  amenities: string;
  economic_growth: string;
  demand_supply: string;
  upcoming_infrastructure: string;
  ongoing_projects: string;
  extracted_rates: string;
  comparable_evidence: string;
  raw_urls_and_listings: string[];
}

export interface DataLakeData {
  projectName: string;
  location: string;
  lat: number;
  lon: number;
  amenities: Amenity[];
  enrichedData: EnrichedData;
}

export interface AnalyzeResponse {
  dataLake: DataLakeData;
  summary: string;
  tokens_used: number;
  estimated_cost: number;
}

export async function analyzeMarketData(projectName: string, location: string): Promise<AnalyzeResponse> {
  // Call the local FastAPI backend
  const res = await fetch('http://localhost:8000/api/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      projectName,
      location
    })
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error((errorData && errorData.detail) ? errorData.detail : 'Failed to analyze market data from backend');
  }

  return res.json();
}
