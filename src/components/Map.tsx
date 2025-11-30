import { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { Feature, MapState } from '../types';
import { MAP_CONFIG, WMS_CONFIG } from '../constants';
import DrawingTools from './DrawingTools';

interface MapComponentProps {
  features: Feature[];
  onAddFeature: (feature: Omit<Feature, 'id' | 'timestamp'>) => void;
  mapState: MapState;
  onMapStateChange: (state: Partial<MapState>) => void;
  layerVisible: boolean;
}

export default function MapComponent({
  features,
  onAddFeature,
  mapState,
  onMapStateChange,
  layerVisible,
}: MapComponentProps) {
  const mapRef = useRef<L.Map | null>(null);
  const wmsLayerRef = useRef<L.TileLayer.WMS | null>(null);
  const markersRef = useRef<Map<string, any>>(new Map());

  // Initialize map
  useEffect(() => {
    if (mapRef.current) return;

    const map = L.map('map', {
      center: MAP_CONFIG.center,
      zoom: MAP_CONFIG.defaultZoom,
      minZoom: MAP_CONFIG.minZoom,
      maxZoom: MAP_CONFIG.maxZoom,
    });

    // Base layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: MAP_CONFIG.maxZoom,
    }).addTo(map);

    // WMS layer
    const wmsLayer = L.tileLayer.wms(WMS_CONFIG.url, {
      layers: WMS_CONFIG.layers,
      format: WMS_CONFIG.format,
      transparent: WMS_CONFIG.transparent,
      version: WMS_CONFIG.version,
      attribution: 'WMS: Geobasis NRW',
      maxZoom: MAP_CONFIG.maxZoom,
    });

    if (layerVisible) {
      wmsLayer.addTo(map);
    }

    wmsLayerRef.current = wmsLayer;
    mapRef.current = map;

    // Handle map click for adding points
    map.on('click', (e: L.LeafletMouseEvent) => {
      onAddFeature({
        type: 'point',
        coordinates: [e.latlng.lat, e.latlng.lng],
        name: `Point ${features.length + 1}`,
      });
    });

    // Handle map move/zoom
    map.on('moveend', () => {
      if (mapRef.current) {
        const center = mapRef.current.getCenter();
        const zoom = mapRef.current.getZoom();
        onMapStateChange({
          center: [center.lat, center.lng],
          zoom,
        });
      }
    });

    return () => {
      // Cleanup
    };
  }, [onAddFeature, features.length, onMapStateChange, layerVisible]);

  // Update map view when search result selected
  useEffect(() => {
    if (!mapRef.current) return;

    mapRef.current.flyTo(mapState.center, mapState.zoom, {
      duration: 1.5,
      easeLinearity: 0.25,
    });
  }, [mapState.center, mapState.zoom]);

  // Handle WMS layer visibility
  useEffect(() => {
    if (!mapRef.current || !wmsLayerRef.current) return;

    if (layerVisible) {
      mapRef.current.addLayer(wmsLayerRef.current);
    } else {
      mapRef.current.removeLayer(wmsLayerRef.current);
    }
  }, [layerVisible]);

  // Handle features rendering - SUPPORTS ALL TYPES
  useEffect(() => {
    if (!mapRef.current) return;
    const map = mapRef.current;

    // Clear existing markers
    markersRef.current.forEach(marker => {
      map.removeLayer(marker);
    });
    markersRef.current.clear();

    // Render all features
    features.forEach(feature => {
      try {
        if (feature.type === 'point') {
          const coords = feature.coordinates as [number, number];
          const marker = L.circleMarker(coords, {
            radius: 8,
            fillColor: feature.color || '#3B82F6',
            color: '#1E40AF',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.8,
          }).bindPopup(`
            <div>
              <strong>${feature.name}</strong>
              <br/>
              <small>${new Date(feature.timestamp).toLocaleString()}</small>
            </div>
          `);

          marker.addTo(map);
          markersRef.current.set(feature.id, marker);
        } 
        else if (feature.type === 'line') {
          const coords = feature.coordinates as [number, number][];
          const polyline = L.polyline(coords, {
            color: feature.color || '#EF4444',
            weight: 3,
            opacity: 0.8,
            dashArray: '5, 5',
          }).bindPopup(`
            <div>
              <strong>${feature.name}</strong>
              <br/>
              <small>${new Date(feature.timestamp).toLocaleString()}</small>
              ${feature.distance ? `<br/>Distance: ${feature.distance.toFixed(2)} km` : ''}
            </div>
          `);

          polyline.addTo(map);
          markersRef.current.set(feature.id, polyline);
        }
        else if (feature.type === 'polygon') {
          const coords = feature.coordinates as [number, number][];
          const polygon = L.polygon(coords, {
            color: feature.color || '#F59E0B',
            fillColor: feature.color || '#FCD34D',
            weight: 2,
            opacity: 0.8,
            fillOpacity: 0.3,
          }).bindPopup(`
            <div>
              <strong>${feature.name}</strong>
              <br/>
              <small>${new Date(feature.timestamp).toLocaleString()}</small>
              ${feature.area ? `<br/>Area: ${feature.area.toFixed(2)} km²` : ''}
            </div>
          `);

          polygon.addTo(map);
          markersRef.current.set(feature.id, polygon);
        }
      } catch (error) {
        console.error('Error rendering feature:', error);
      }
    });
  }, [features]);

  return (
    <>
      <div id="map" className="w-full h-full" />
      <DrawingTools mapRef={mapRef} onAddFeature={onAddFeature} />
    </>
  );
}
