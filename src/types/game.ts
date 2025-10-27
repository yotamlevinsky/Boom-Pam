export interface Person {
  id: number;
  name: string;
  age: number;
  gender: string;
  neighborhood: string;
  income: number;
  sugarPreference: string;
}

export interface TargetAudience {
  age?: string;
  gender?: string;
  neighborhood?: string;
}

export interface SimulationResult {
  customer: Person;
  purchased: boolean;
  earnings: number;
  matchScore: string;
}

export interface GameHistoryRound {
  round: number;
  earnings: number;
  targetAudience: TargetAudience;
  slogan: string;
  sloganEffective: boolean | null;
}

export interface AnalysisData {
  sample: Person[];
  sampleSize: number;
  showChart: boolean;
  analysisSubPhase: number;
  currentSampleView: number | null;
}

export interface AIMentorMessage {
  type: 'user' | 'ai';
  text: string;
}

export interface AIMentor {
  messages: AIMentorMessage[];
  currentInput: string;
  isTyping: boolean;
  interactionCount: number;
}

export interface GameState {
  gameStarted: boolean;
  startPhase: number;
  phase: number;
  round: number;
  maxRounds: number;
  budget: number;
  targetAudience: TargetAudience;
  slogan: string;
  sloganEffective: boolean | null;
  currentSimulation: Person[];
  simulationResults: SimulationResult[];
  roundEarnings: number;
  marketPopulation: Person[];
  gameHistory: GameHistoryRound[];
  allSamples: Record<number, Person[]>;
  analysisData: AnalysisData;
  aiMentor: AIMentor;
}

export interface GameAttributes {
  gender: string[];
  age: string[];
  neighborhood: string[];
}