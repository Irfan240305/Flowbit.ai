import { useState } from 'react';
import type { Feature } from '../types';
import { exportAsGeoJSON, importGeoJSON } from '../utils/geoUtils';

interface DrawingToolbarProps {
  features: Feature[];
  onImport: (features: Feature[]) => void;
}

export default function DrawingToolbar({ features, onImport }: DrawingToolbarProps) {
  const [isImporting, setIsImporting] = useState(false);

  const handleExport = () => {
    exportAsGeoJSON(features);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsImporting(true);
    try {
      const importedFeatures = await importGeoJSON(file);
      onImport(importedFeatures);
      alert(`✅ Imported ${importedFeatures.length} features!`);
    } catch (error) {
      alert(`❌ Error importing GeoJSON: ${error}`);
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <div className="flex gap-2 items-center">
      <button
        onClick={handleExport}
        disabled={features.length === 0}
        className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
        title="Export all features as GeoJSON"
      >
        📥 Export
      </button>

      <label className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 cursor-pointer flex items-center gap-1">
        {isImporting ? '⏳ Importing...' : '📤 Import'}
        <input
          type="file"
          accept=".geojson,.json"
          onChange={handleImport}
          disabled={isImporting}
          className="hidden"
        />
      </label>
    </div>
  );
}
