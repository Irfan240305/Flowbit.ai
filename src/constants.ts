export const MAP_CONFIG = {
  center: [51.9, 7.5] as [number, number],
  defaultZoom: 10,
  minZoom: 5,
  maxZoom: 20,
};

export const WMS_CONFIG = {
  url: 'https://www.wms.nrw.de/geobasis/wms_nw_dop',
  layers: '0',
  format: 'image/png',
  transparent: true,
  version: '1.3.0',
};

export const NOMINATIM_API = 'https://nominatim.openstreetmap.org/search';

export const STORAGE_KEY = 'aoi_features';
