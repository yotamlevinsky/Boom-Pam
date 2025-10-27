import { Person, TargetAudience } from '../types/game';

export const calculatePurchaseProbability = (
  customer: Person, 
  targetAudience: TargetAudience, 
  sloganEffective: boolean | null
): number => {
  let probability = 0.10;
  
  let matchScore = 0;
  let totalPossible = 0;
  
  Object.entries(targetAudience).forEach(([key, value]) => {
    totalPossible++;
    
    if (key === 'gender' && customer.gender === value) {
      matchScore++;
    }
    
    if (key === 'neighborhood' && customer.neighborhood === value) {
      matchScore++;
    }
    
    if (key === 'age') {
      const customerAge = customer.age;
      const ranges: Record<string, [number, number]> = {
        '20-25': [20, 25], '26-30': [26, 30], '31-35': [31, 35],
        '36-40': [36, 40], '41-45': [41, 45], '46-50': [46, 50], '51-60': [51, 60]
      };
      const [min, max] = ranges[value] || [0, 0];
      if (customerAge >= min && customerAge <= max) {
        matchScore++;
      }
    }
  });
  
  if (totalPossible > 0) {
    probability += (matchScore / totalPossible) * 0.60;
  }
  
  if (customer.sugarPreference === 'גבוהה') {
    probability += 0.30;
  } else if (customer.sugarPreference === 'בינונית') {
    probability += 0.15;
  }
  
  if (sloganEffective && customer.sugarPreference === 'בינונית') {
    probability += 0.20;
  }
  
  if (customer.income > 10000) {
    probability += 0.10;
  }
  
  return Math.min(probability, 0.90);
};

export const getMatchScore = (customer: Person, targetAudience: TargetAudience): string => {
  let matches = 0;
  let total = Object.keys(targetAudience).length;
  
  Object.entries(targetAudience).forEach(([key, value]) => {
    if (key === 'gender' && customer.gender === value) matches++;
    if (key === 'neighborhood' && customer.neighborhood === value) matches++;
    
    if (key === 'age') {
      const customerAge = customer.age;
      const ranges: Record<string, [number, number]> = {
        '20-25': [20, 25], '26-30': [26, 30], '31-35': [31, 35],
        '36-40': [36, 40], '41-45': [41, 45], '46-50': [46, 50], '51-60': [51, 60]
      };
      const [min, max] = ranges[value] || [0, 0];
      if (customerAge >= min && customerAge <= max) matches++;
    }
  });
  
  return `${matches}/${total}`;
};

export const checkSloganEffectiveness = (slogan: string): boolean => {
  return slogan.length > 5 && 
         (slogan.includes('מתוק') || 
          slogan.includes('טעים') || 
          slogan.includes('רענן') ||
          slogan.includes('מושלם') ||
          slogan.includes('חדש') ||
          slogan.includes('מיוחד'));
};

export const getSampleSize = (round: number): number => {
  if (round === 1) return 5;
  if (round === 2) return 10;
  if (round === 3) return 15;
  return 20;
};