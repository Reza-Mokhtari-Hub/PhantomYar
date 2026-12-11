import React from 'react';
import {
  Activity,
  AlignCenter,
  Armchair,
  Component,
  Crown,
  FlaskConical,
  GitBranch,
  Layers,
  Scan,
  Scissors,
  Shapes,
  ShieldCheck,
  Smile,
  Stethoscope,
} from 'lucide-react';
import type { CategoryIconKey } from '@/src/types/content';

interface CategoryIconProps {
  icon: CategoryIconKey;
  className?: string;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({
  icon,
  className = 'w-5 h-5',
}) => {
  switch (icon) {
    case 'drill':
      return <Stethoscope className={className} aria-hidden="true" />;
    case 'git-branch':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'crown':
      return <Crown className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'component':
      return <Component className={className} aria-hidden="true" />;
    case 'activity':
      return <Activity className={className} aria-hidden="true" />;
    case 'scissors':
      return <Scissors className={className} aria-hidden="true" />;
    case 'smile':
      return <Smile className={className} aria-hidden="true" />;
    case 'align-center':
      return <AlignCenter className={className} aria-hidden="true" />;
    case 'scan':
      return <Scan className={className} aria-hidden="true" />;
    case 'shapes':
      return <Shapes className={className} aria-hidden="true" />;
    case 'flask-conical':
      return <FlaskConical className={className} aria-hidden="true" />;
    case 'shield-check':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'armchair':
      return <Armchair className={className} aria-hidden="true" />;
  }
};
