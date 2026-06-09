export type PageRoute =
  | 'home'
  | 'solutions/shm'
  | 'solutions/ndt'
  | 'solutions/bridge-inspection'
  | 'solutions/asset-monitoring'
  | 'solutions/geotechnical'
  | 'solutions/fatigue-assessment'
  | 'solutions/digital-engineering'
  | 'products'
  | 'case-studies'
  | 'case-studies/bridgepulse'
  | 'about'
  | 'contact'
  | 'partnerships';

export interface SolutionItem {
  id: string;
  title: string;
  shortDesc: string;
  desc: string;
  features: string[];
  metrics?: { label: string; value: string }[];
}
