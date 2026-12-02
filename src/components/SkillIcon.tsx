import { FALLBACK_ICON, ICON_MAP } from '../data/iconMap';

export function SkillIcon({
  name,
  className,
  size = 22,
}: {
  name: string;
  className?: string;
  size?: number;
}) {
  const Icon = ICON_MAP[name] ?? FALLBACK_ICON;
  return <Icon className={className} size={size} strokeWidth={1.5} />;
}
