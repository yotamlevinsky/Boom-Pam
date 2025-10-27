import { Person } from '../types/game';

export const parseCSVData = (csvText: string): Person[] => {
  const lines = csvText.split('\n').slice(1);
  return lines
    .filter(line => line.trim())
    .map(line => {
      const [id, name, age, gender, neighborhood, income, consuming_sweet_drinks] = line.split(',');
      return {
        id: parseInt(id),
        name: name,
        age: parseInt(age),
        gender: gender === 'Male' ? 'זכר' : 'נקבה',
        neighborhood: neighborhood,
        income: parseInt(income),
        sugarPreference: consuming_sweet_drinks === 'High' ? 'גבוהה' : 
                        consuming_sweet_drinks === 'Moderate' ? 'בינונית' : 'נמוכה'
      };
    });
};

const loadFromGitHub = async (): Promise<Person[]> => {
  const response = await fetch('https://raw.githubusercontent.com/yotamlevinsky/TelAvivSynth/refs/heads/main/synthetic_tel_aviv_data_2025-09-03%20(2).csv');
  if (!response.ok) {
    throw new Error(`GitHub fetch failed: ${response.status} ${response.statusText}`);
  }
  const csvText = await response.text();
  return parseCSVData(csvText);
};

const loadFromLocalFile = async (): Promise<Person[]> => {
  try {
    const response = await fetch('/src/data/synthetic_tel_aviv_data_2025-09-03 (1).csv');
    if (!response.ok) {
      throw new Error(`Local file fetch failed: ${response.status} ${response.statusText}`);
    }
    const csvText = await response.text();
    return parseCSVData(csvText);
  } catch (error) {
    throw new Error(`Could not load local CSV file: ${error}`);
  }
};

export const loadMarketData = async (): Promise<Person[]> => {
  // Try GitHub first (most up-to-date data)
  try {
    console.log('Attempting to load data from GitHub...');
    const data = await loadFromGitHub();
    console.log(`Successfully loaded ${data.length} records from GitHub`);
    return data;
  } catch (githubError) {
    console.warn('GitHub data loading failed:', githubError);
    
    // Fall back to local file
    try {
      console.log('Attempting to load data from local file...');
      const data = await loadFromLocalFile();
      console.log(`Successfully loaded ${data.length} records from local file`);
      return data;
    } catch (localError) {
      console.error('Local data loading failed:', localError);
      
      // No fallback data - throw error
      throw new Error(
        'אין אפשרות לטעון נתונים אמיתיים. המשחק זקוק לנתונים אמיתיים כדי לפעול.\n' +
        'Real data loading failed. This game requires real data to function properly.\n\n' +
        `GitHub error: ${githubError instanceof Error ? githubError.message : String(githubError)}\n` +
        `Local file error: ${localError instanceof Error ? localError.message : String(localError)}`
      );
    }
  }
};