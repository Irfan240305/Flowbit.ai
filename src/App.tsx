import { useState, useEffect } from 'react';
import Layout from './components/Layout';
import MapComponent from './components/Map';
import Sidebar from './components/Sidebar';
import type { Feature, MapState } from './types';
import { saveFeatures, loadFeatures } from './utils/storage';

export default function App() {
  const [features, setFeatures] = useState<Feature[]>([]);
  const [mapState, setMapState] = useState<MapState>({
    center: [51.9, 7.5],
    zoom: 10,
  });
  const [layerVisible, setLayerVisible] = useState(true);

  // Load features from localStorage on mount
  useEffect(() => {
    const savedFeatures = loadFeatures();
    if (savedFeatures.length > 0) {
      setFeatures(savedFeatures);
    }
  }, []);

  // Save features whenever they change
  useEffect(() => {
    if (features.length > 0) {
      saveFeatures(features);
    } else {
      localStorage.removeItem('aoi_features');
    }
  }, [features]);

  const addFeature = (feature: Omit<Feature, 'id' | 'timestamp'>) => {
    const newFeature: Feature = {
      ...feature,
      id: `feature_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      timestamp: Date.now(),
    };
    setFeatures([...features, newFeature]);
  };

  const deleteFeature = (id: string) => {
    setFeatures(features.filter(f => f.id !== id));
  };

  const updateMapState = (newState: Partial<MapState>) => {
    setMapState(prev => ({ ...prev, ...newState }));
  };

  return (
    <Layout
      sidebar={
        <Sidebar
          features={features}
          onDeleteFeature={deleteFeature}
          layerVisible={layerVisible}
          onLayerToggle={setLayerVisible}
          mapState={mapState}
          onMapStateChange={updateMapState}
        />
      }
      main={
        <MapComponent
          features={features}
          onAddFeature={addFeature}
          mapState={mapState}
          onMapStateChange={updateMapState}
          layerVisible={layerVisible}
        />
      }
    />
  );
}
