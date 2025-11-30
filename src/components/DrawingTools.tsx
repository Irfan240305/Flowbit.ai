import { useEffect, useRef } from 'react';
import L from 'leaflet';
import type { Feature } from '../types';
import 'leaflet-draw/dist/leaflet.draw.css';

interface DrawingToolsProps {
  mapRef: React.MutableRefObject<L.Map | null>;
  onAddFeature: (feature: Omit<Feature, 'id' | 'timestamp'>) => void;
}

export default function DrawingTools({ mapRef, onAddFeature }: DrawingToolsProps) {
  const drawnItemsRef = useRef<any>(null);

  useEffect(() => {
    if (!mapRef.current) return;

    const map = mapRef.current;

    const initDraw = async () => {
      try {
        // Load the library
        await import('leaflet-draw');

        // Create feature group
        const drawnItems = new (L.FeatureGroup as any)();
        map.addLayer(drawnItems);
        drawnItemsRef.current = drawnItems;

        // Get Draw class
        const Draw = (L.Control as any).Draw;

        if (!Draw) {
          console.log('Draw control loading...');
          return;
        }

        // CORRECT CONFIG - edit must be an object!
        const drawControl = new Draw({
          position: 'topleft',
          draw: {
            polygon: true,
            polyline: true,
            rectangle: false,
            circle: false,
            marker: false,
          },
          edit: {
            featureGroup: drawnItems,
            remove: true,
          },
        });

        map.addControl(drawControl);

        // Draw created
        map.on('draw:created', (e: any) => {
          const layer = e.layer;
          const geoJson = layer.toGeoJSON();
          const type = geoJson.geometry.type;

          drawnItems.addLayer(layer);

          let featureType: 'point' | 'line' | 'polygon' = 'polygon';
          if (type === 'Point') featureType = 'point';
          if (type === 'LineString') featureType = 'line';

          onAddFeature({
            type: featureType,
            coordinates: geoJson.geometry.coordinates,
            name: `${type} ${new Date().toLocaleTimeString()}`,
          });
        });

        map.on('draw:edited', () => {
          console.log('Feature edited');
        });

        map.on('draw:deleted', () => {
          console.log('Feature deleted');
        });

      } catch (error) {
        console.warn('Drawing initialization:', error);
      }
    };

    initDraw();

  }, [mapRef, onAddFeature]);

  return null;
}
