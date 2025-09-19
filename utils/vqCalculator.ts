
import type { VQInput } from '../types';

export const calculateVQ = (inputs: VQInput): number => {
  let score = 0;

  // Shopping Score (Max 25)
  if (inputs.shopping === 0) {
    score += 25;
  } else if (inputs.shopping <= 2) {
    score += 18;
  } else if (inputs.shopping <= 5) {
    score += 10;
  } else {
    score += 2;
  }

  // Food Waste Score (Max 20)
  const foodWasteScore = 20 - (inputs.foodWaste / 100) * 20;
  score += foodWasteScore;
  
  // Energy Usage Score (Max 20)
  if (inputs.energyUsage === 'low') {
    score += 20;
  } else if (inputs.energyUsage === 'medium') {
    score += 10;
  } else {
    score += 2;
  }

  // Transportation Score (Max 20)
  if (inputs.transportation === 'walk_bike') {
    score += 20;
  } else if (inputs.transportation === 'public') {
    score += 15;
  } else {
    score += 5;
  }

  // Recycling Score (Max 15)
  const recyclingScore = (inputs.recycling / 100) * 15;
  score += recyclingScore;
  
  return Math.round(score);
};
