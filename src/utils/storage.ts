import type { Feature } from '../types';
import { STORAGE_KEY } from '../constants';

export const saveFeatures = (features: Feature[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(features));
  } catch (error) {
    console.error('Failed to save features:', error);
  }
};

export const loadFeatures = (): Feature[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Failed to load features:', error);
    return [];
  }
};

export const clearFeatures = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear features:', error);
  }
};
