interface LayerPanelProps {
  layerVisible: boolean;
  onLayerToggle: (visible: boolean) => void;
  featureCount: number;
}

export default function LayerPanel({
  layerVisible,
  onLayerToggle,
  featureCount,
}: LayerPanelProps) {
  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Layers</h3>

      <div className="space-y-3">
        <label className="flex items-center space-x-3 cursor-pointer">
          <input
            type="checkbox"
            checked={layerVisible}
            onChange={(e) => onLayerToggle(e.target.checked)}
            className="w-4 h-4 text-primary rounded border-gray-300 focus:ring-primary"
          />
          <span className="text-sm font-medium text-gray-700">WMS Satellite Layer</span>
        </label>

        <div className="pt-3 border-t border-gray-200">
          <p className="text-xs text-gray-600 font-medium">Areas Created</p>
          <p className="text-2xl font-bold text-primary mt-1">{featureCount}</p>
        </div>
      </div>
    </div>
  );
}
