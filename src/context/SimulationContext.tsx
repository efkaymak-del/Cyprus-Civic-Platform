import React, { createContext, useContext, useReducer } from 'react';
import { SimulationState, Community } from '../types';

type SimulationAction =
  | { type: 'SET_TERRITORY_NORTH_PCT'; payload: number }
  | { type: 'SET_GOVERNANCE_FIELD'; field: keyof SimulationState['governance']; payload: string }
  | { type: 'SET_PROPERTY_FIELD'; field: keyof SimulationState['property']; payload: any }
  | { type: 'SET_SECURITY_FIELD'; field: keyof SimulationState['security']; payload: any }
  | { type: 'RESET_SIMULATION' };

const initialSimulationState: SimulationState = {
  territory: {
    northPercentage: 36.2, // Status quo
  },
  governance: {
    model: 'federation',
    presidency: 'rotating',
    legislature: 'bicameral',
    vetoScope: 'broad',
  },
  property: {
    restitutionPercentage: 50,
    compensationModel: 'market-value',
    occupantProtection: 'transitional',
    timelineYears: 15,
    internationalFund: 10,
  },
  security: {
    guarantorSystem: 'modified',
    troopPresence: 'reduced',
    troopTimeline: 10,
    euRole: 'monitoring',
    demilitarization: 'partial',
  },
};

const simulationReducer = (state: SimulationState, action: SimulationAction): SimulationState => {
  switch (action.type) {
    case 'SET_TERRITORY_NORTH_PCT':
      return { ...state, territory: { ...state.territory, northPercentage: action.payload } };
    case 'SET_GOVERNANCE_FIELD':
      return { ...state, governance: { ...state.governance, [action.field]: action.payload } };
    case 'SET_PROPERTY_FIELD':
      return { ...state, property: { ...state.property, [action.field]: action.payload } };
    case 'SET_SECURITY_FIELD':
      return { ...state, security: { ...state.security, [action.field]: action.payload } };
    case 'RESET_SIMULATION':
      return initialSimulationState;
    default:
      return state;
  }
};

interface SimulationContextType {
  state: SimulationState;
  dispatch: React.Dispatch<SimulationAction>;
}

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

export const SimulationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(simulationReducer, initialSimulationState);

  return (
    <SimulationContext.Provider value={{ state, dispatch }}>
      {children}
    </SimulationContext.Provider>
  );
};

export const useSimulation = () => {
  const context = useContext(SimulationContext);
  if (!context) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
};
