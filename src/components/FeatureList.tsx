import type { Feature } from '../types';

interface FeatureListProps {
  features: Feature[];
  onDeleteFeature: (id: string) => void;
}

export default function FeatureList({ features, onDeleteFeature }: FeatureListProps) {
  return (
    <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Areas of Interest</h3>

      <div className="space-y-2 max-h-96 overflow-y-auto scrollbar-hide">
        {features.length === 0 ? (
          <p className="text-sm text-gray-600 italic">No areas created yet. Click on the map to add points.</p>
        ) : (
          features.map((feature) => (
            <div
              key={feature.id}
              className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-lg hover:shadow-sm transition"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">{feature.name}</p>
                <p className="text-xs text-gray-600">
                  {new Date(feature.timestamp).toLocaleTimeString()}
                </p>
              </div>
              <button
                onClick={() => onDeleteFeature(feature.id)}
                className="ml-2 px-2 py-1 text-xs text-white bg-danger hover:bg-red-600 rounded transition"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
