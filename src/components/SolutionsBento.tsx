import { ServicesMatrix } from './ServicesMatrix';
import { PageRoute } from '../types';

interface SolutionsBentoProps {
  onNavigate: (route: PageRoute) => void;
}

export function SolutionsBento({ onNavigate }: SolutionsBentoProps) {
  return <ServicesMatrix onNavigate={onNavigate} />;
}
