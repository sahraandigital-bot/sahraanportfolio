import type { ComponentType } from 'react';
import {
  Ad,
  BrainCircuit,
  Clapperboard,
  Compass,
  Megaphone,
  MousePointerClick,
  Palette,
  Search,
  Share2,
  SwatchBook,
  Type,
} from 'lucide-react';
import { WordPressIcon } from '../components/icons';

export type IconComponent = ComponentType<{
  size?: number | string;
  className?: string;
  strokeWidth?: number | string;
}>;

/** name -> icon component. Keys are used by `src/data/*`. */
export const ICON_MAP: Record<string, IconComponent> = {
  Ad,
  BrainCircuit,
  Clapperboard,
  Compass,
  Megaphone,
  MousePointerClick,
  Palette,
  Search,
  Share2,
  SwatchBook,
  Type,
  WordPress: WordPressIcon,
};

export const FALLBACK_ICON = Search;
