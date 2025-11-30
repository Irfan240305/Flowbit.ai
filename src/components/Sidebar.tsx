import SearchBar from './SearchBar';
import LayerPanel from './LayerPanel';
import FeatureList from './FeatureList';
import type { Feature, MapState } from '../types';

interface SidebarProps {
  features: Feature[];
  onDeleteFeature: (id: string) => void;
  layerVisible: boolean;
  onLayerToggle: (visible: boolean) => void;
  mapState: MapState;
  onMapStateChange: (state: Partial<MapState>) => void;
}

export default function Sidebar({
  features,
  onDeleteFeature,
  layerVisible,
  onLayerToggle,
  mapState,
  onMapStateChange,
}: SidebarProps) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">AOI Creator</h1>
        <p className="text-sm text-gray-600 mt-1">Area of Interest Management</p>
      </div>

      <SearchBar onMapStateChange={onMapStateChange} />

      <LayerPanel
        layerVisible={layerVisible}
        onLayerToggle={onLayerToggle}
        featureCount={features.length}
      />

      <FeatureList features={features} onDeleteFeature={onDeleteFeature} />
    </div>
  );
}
