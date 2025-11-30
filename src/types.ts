export interface Feature {
  id: string;
  type: 'point' | 'line' | 'polygon';
  coordinates: any; // Flexible for all types
  name: string;
  timestamp: number;
  area?: number; // Optional area for polygons
  distance?: number; // Optional distance for lines
  color?: string; // Optional color customization
  metadata?: Record<string, any>; // Optional metadata
}

export interface MapState {
  center: [number, number];
  zoom: number;
}

export interface SearchResult {
  lat: number;
  lon: number;
  display_name: string;
}
