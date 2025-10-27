# Boom Pam Game - Refactored

This is a refactored version of the Boom Pam business simulation game, broken down into logical components and organized in a clean directory structure.

## Project Structure

```
src/
├── components/           # React UI components
│   ├── GameHeader.tsx       # Game header with budget and round info
│   ├── IntroPages.tsx       # Three intro screens
│   ├── TargetAudiencePhase.tsx  # Phase 1 - Target audience selection
│   ├── SloganPhase.tsx      # Phase 2 - Slogan creation
│   ├── SimulationPhase.tsx  # Phase 3 - Market simulation
│   ├── AnalysisPhase.tsx    # Phase 4 - Data analysis with AI mentor
│   ├── AIMentor.tsx         # AI mentor chat component
│   ├── CustomChart.tsx      # Scatter plot chart component
│   ├── ProgressTracker.tsx  # Game progress visualization
│   └── index.ts             # Component exports
├── hooks/                # Custom React hooks
│   ├── useGameState.ts      # Game state management
│   ├── useMarketData.ts     # Market data loading
│   ├── useAudioPlayer.ts    # Audio controls
│   └── index.ts             # Hook exports
├── utils/                # Utility functions
│   ├── calculations.ts      # Purchase probability & scoring logic
│   ├── dataProcessing.ts    # CSV parsing & data loading
│   ├── gameLogic.ts         # Game rules & utilities
│   └── index.ts             # Utility exports
├── types/                # TypeScript type definitions
│   └── game.ts              # All game-related types
├── BoomPamGame.tsx       # Main game component
└── index.tsx             # Main exports
```

## Key Features

- **Modular Architecture**: Separated concerns into logical components
- **Type Safety**: Full TypeScript support with comprehensive type definitions
- **Custom Hooks**: Reusable state management and side effects
- **Clean Components**: Each component has a single responsibility
- **Utility Functions**: Shared logic extracted into pure functions
- **Real Data Only**: No fallback generated data - requires real CSV data sources

## Usage

```tsx
import { BoomPamGame } from './src';

function App() {
  return <BoomPamGame />;
}
```

## Components Overview

### Game Phases
1. **Target Audience Phase**: Select demographic criteria
2. **Slogan Phase**: Create marketing message
3. **Simulation Phase**: Run market simulation
4. **Analysis Phase**: Review results with AI mentor

### Key Components
- **GameHeader**: Shows budget, round info
- **IntroPages**: Three dramatic intro screens
- **CustomChart**: Interactive scatter plot visualization
- **AIMentor**: AI-powered analysis assistant
- **ProgressTracker**: Visual game progress

### Hooks
- **useGameState**: Manages all game state and actions
- **useMarketData**: Handles CSV data loading with fallback
- **useAudioPlayer**: Controls background audio

### Utilities
- **calculations**: Purchase probability algorithms
- **dataProcessing**: CSV parsing and data transformation
- **gameLogic**: Game rules and helper functions

## Original File

The original monolithic file `boom-pam-game (1).tsx` (1104 lines) has been broken down into:
- 11 focused components
- 3 custom hooks  
- 3 utility modules
- 1 comprehensive type definition file

This improves maintainability, testability, and reusability while preserving all original functionality.

## Data Sources

The game now requires **real data only** and will show an error if data cannot be loaded. Data sources (in order of priority):

1. **GitHub (Primary)**: `https://raw.githubusercontent.com/yotamlevinsky/TelAvivSynth/refs/heads/main/synthetic_tel_aviv_data_2025-09-03%20(2).csv`
2. **Local Fallback**: `/src/data/synthetic_tel_aviv_data_2025-09-03 (1).csv`

### Data Loading Behavior

- ✅ **Success**: Game loads with real Tel Aviv population data
- ⚠️ **GitHub Unavailable**: Falls back to local CSV file
- ❌ **Both Unavailable**: Shows error screen with retry option
- 🚫 **No Generated Data**: Removed hardcoded fallback data to ensure data authenticity

The game includes a comprehensive error handling system with retry functionality when data loading fails.