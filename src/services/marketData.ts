export interface PricingRecord {
  portal: string;
  area_type: string;
  rate?: string | null;
  price_range: string;
  evidence: string;
  confidence: string;
  source_url: string;
  website_authenticity_score?: number;
  website_authenticity_category?: string;
}

export interface PricingIntelligence {
  project_name: string;
  location: string;
  openai_intelligence: PricingRecord[];
  gemini_intelligence: PricingRecord[];
}

export interface AnalyzeResponse {
  data: PricingIntelligence;
  tokens_used: number;
  estimated_cost: number;
}

export async function analyzeMarketData(projectName: string, location: string, propertyType: string): Promise<AnalyzeResponse> {
  // Call the local FastAPI backend
  const res = await fetch('http://localhost:8000/api/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      projectName,
      location,
      propertyType
    })
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => null);
    throw new Error((errorData && errorData.detail) ? errorData.detail : 'Failed to analyze market data from backend');
  }

  return res.json();
}
