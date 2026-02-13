export enum AppView {
  HOME = 'HOME',
  SIMULATION = 'SIMULATION',
  THEORY = 'THEORY',
  ABOUT = 'ABOUT'
}

export enum SimulationModule {
  SAMPLING = 'SAMPLING', // Sedimentation
  LOADING = 'LOADING',   // Hemocytometer Loading
  STAINING = 'STAINING'  // Trypan Blue
}

export interface ToolItem {
  id: string;
  name: string;
  subLabel?: string;
  description: string;
  tags: string[];
  imageUrl: string;
  category: 'Material' | 'Instrument' | 'Reagent';
}

export interface ExperimentGoal {
  id: string;
  title: string;
  description: string;
  icon: string;
}
