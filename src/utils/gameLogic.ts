import { Person, GameAttributes } from '../types/game';

export const getAttributes = (marketPopulation: Person[]): GameAttributes => {
  const uniqueNeighborhoods = [...new Set(marketPopulation.map(p => p.neighborhood))].filter(n => n);
  const ageRanges = ['20-25', '26-30', '31-35', '36-40', '41-45', '46-50', '51-60'];
  
  return {
    gender: ['זכר', 'נקבה'],
    age: ageRanges,
    neighborhood: uniqueNeighborhoods.length > 0 ? uniqueNeighborhoods : ['שפירא', 'כרם התימנים', 'בבלי']
  };
};

export const getAvailableCategories = (round: number): string[] => {
  if (round === 1) return ['age'];
  if (round === 2) return ['age', 'neighborhood'];
  return ['age', 'neighborhood', 'gender'];
};

export const shuffleArray = <T>(array: T[]): T[] => {
  return [...array].sort(() => 0.5 - Math.random());
};

export const getRandomSample = (population: Person[], size: number): Person[] => {
  const shuffled = shuffleArray(population);
  return shuffled.slice(0, size);
};