/**
 * Type definitions for BI Dashboard application
 */

// Data types
export interface ProductItem {
  category: string;
  demographic: string;
  priceBracket: string;
  profitabilityScore: number;
  trendThisMonth: number;
  unitsSold: number;
}

// Filter types
export interface Filters {
  priceBracket?: string[];
  demographic?: string[];
  category?: string | null;
}

// Chart and metrics types
export interface ChartDataPoint {
  name: string;
  y: number;
}

export interface Metrics {
  percent: string;
  categoryCounts: ChartDataPoint[];
  profitDist: ChartDataPoint[];
  trendDist: ChartDataPoint[];
  totalUnits: number;
}

// Label mapping types
export interface LabelMaps {
  categories: Record<string, string>;
  demographics: Record<string, string>;
  priceBrackets: Record<string, string>;
  trends: Record<string, string>;
  profitability: Record<string, string>;
} 