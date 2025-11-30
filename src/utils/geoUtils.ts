import type { Feature } from '../types';

export const exportAsGeoJSON = (features: Feature[]) => {
  const geoJsonCollection = {
    type: 'FeatureCollection',
    features: features.map(f => ({
      type: 'Feature',
      geometry: {
        type: f.type === 'line' ? 'LineString' : f.type === 'polygon' ? 'Polygon' : 'Point',
        coordinates: f.coordinates,
      },
      properties: { name: f.name },
    })),
  };

  const dataStr = JSON.stringify(geoJsonCollection, null, 2);
  const dataBlob = new Blob([dataStr], { type: 'application/json' });
  const url = URL.createObjectURL(dataBlob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `aoi-features-${Date.now()}.geojson`;
  link.click();
  URL.revokeObjectURL(url);
};

export const importGeoJSON = (file: File): Promise<Feature[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const geoJson = JSON.parse(e.target?.result as string);
        const features = geoJson.features.map((f: any, idx: number) => ({
          id: `feature-${Date.now()}-${idx}`,
          type: f.geometry.type === 'LineString' ? 'line' : f.geometry.type === 'Polygon' ? 'polygon' : 'point',
          coordinates: f.geometry.coordinates,
          name: f.properties?.name || `Imported ${f.geometry.type}`,
          timestamp: Date.now(),
        }));
        resolve(features);
      } catch (error) {
        reject(error);
      }
    };
    reader.readAsText(file);
  });
};
