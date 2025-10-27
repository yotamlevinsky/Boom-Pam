import { useState } from 'react';
import { GameState, Person } from '../types/game';
import { getSampleSize } from '../utils/calculations';

const initialGameState: GameState = {
  gameStarted: false,
  startPhase: 0,
  phase: 1,
  round: 1,
  maxRounds: 10,
  budget: 1000,
  targetAudience: {},
  slogan: '',
  sloganEffective: null,
  currentSimulation: [],
  simulationResults: [],
  roundEarnings: 0,
  marketPopulation: [],
  gameHistory: [],
  allSamples: {},
  analysisData: {
    sample: [],
    sampleSize: 5,
    showChart: false,
    analysisSubPhase: 0,
    currentSampleView: null
  },
  aiMentor: {
    messages: [],
    currentInput: '',
    isTyping: false,
    interactionCount: 0
  }
};

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(initialGameState);

  const updateGameState = (updates: Partial<GameState>) => {
    setGameState(prev => ({ ...prev, ...updates }));
  };

  const updateTargetAudience = (category: string, value: string) => {
    setGameState(prev => ({
      ...prev,
      targetAudience: {
        ...prev.targetAudience,
        [category]: value
      }
    }));
  };

  const updateSlogan = (slogan: string) => {
    setGameState(prev => ({
      ...prev,
      slogan,
      sloganEffective: null
    }));
  };

  const setSloganEffectiveness = (effective: boolean) => {
    setGameState(prev => ({ ...prev, sloganEffective: effective }));
  };

  const addSimulationResult = (result: any) => {
    setGameState(prev => ({
      ...prev,
      simulationResults: [...prev.simulationResults, result],
      roundEarnings: prev.roundEarnings + result.earnings
    }));
  };

  const completeRound = (totalEarnings: number, autoSample: Person[]) => {
    setGameState(prev => ({
      ...prev,
      phase: 4,
      budget: prev.budget + totalEarnings,
      gameHistory: [...prev.gameHistory, {
        round: prev.round,
        earnings: totalEarnings,
        targetAudience: { ...prev.targetAudience },
        slogan: prev.slogan,
        sloganEffective: prev.sloganEffective
      }],
      allSamples: {
        ...prev.allSamples,
        [prev.round]: autoSample
      },
      analysisData: {
        sample: autoSample,
        sampleSize: getSampleSize(prev.round),
        showChart: true,
        analysisSubPhase: 1,
        currentSampleView: prev.round
      },
      aiMentor: {
        messages: [],
        currentInput: '',
        isTyping: false,
        interactionCount: 0
      }
    }));
  };

  const startNewRound = () => {
    setGameState(prev => ({
      ...prev,
      phase: 1,
      round: prev.round + 1,
      targetAudience: {},
      slogan: '',
      sloganEffective: null,
      currentSimulation: [],
      simulationResults: [],
      roundEarnings: 0,
      analysisData: { 
        sample: [], 
        sampleSize: getSampleSize(prev.round + 1), 
        showChart: false, 
        analysisSubPhase: 0, 
        currentSampleView: null 
      },
      aiMentor: { messages: [], currentInput: '', isTyping: false, interactionCount: 0 }
    }));
  };

  const updateAIMentor = (updates: Partial<typeof gameState.aiMentor>) => {
    setGameState(prev => ({
      ...prev,
      aiMentor: { ...prev.aiMentor, ...updates }
    }));
  };

  const addAIMessage = (message: { type: 'user' | 'ai'; text: string }) => {
    setGameState(prev => ({
      ...prev,
      aiMentor: {
        ...prev.aiMentor,
        messages: [...prev.aiMentor.messages, message]
      }
    }));
  };

  const updateAnalysisData = (updates: Partial<typeof gameState.analysisData>) => {
    setGameState(prev => ({
      ...prev,
      analysisData: { ...prev.analysisData, ...updates }
    }));
  };

  return {
    gameState,
    updateGameState,
    updateTargetAudience,
    updateSlogan,
    setSloganEffectiveness,
    addSimulationResult,
    completeRound,
    startNewRound,
    updateAIMentor,
    addAIMessage,
    updateAnalysisData
  };
};