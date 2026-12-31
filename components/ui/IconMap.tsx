import {
  Atom,
  Code2,
  Database,
  Dribbble,
  Figma,
  FileCode,
  Github,
  Globe,
  Instagram,
  Layers,
  Layout,
  Linkedin,
  Mail,
  MonitorSmartphone,
  Palette,
  Server,
  ShieldCheck,
  Sparkles,
  Twitter,
  Wind,
  Youtube,
  type LucideProps,
} from 'lucide-react';
import type { ComponentType } from 'react';

const ICON_MAP: Record<string, ComponentType<LucideProps>> = {
  Palette,
  Layout,
  Code2,
  Layers,
  FileCode,
  Atom,
  Wind,
  Sparkles,
  Figma,
  MonitorSmartphone,
  Database,
  Server,
  ShieldCheck,
  Github,
  Linkedin,
  Twitter,
  Dribbble,
  Instagram,
  Youtube,
  Globe,
  Mail,
};

export function DynamicIcon({
  name,
  className,
}: {
  name?: string | null;
  className?: string;
}) {
  const Icon = (name && ICON_MAP[name]) || Sparkles;
  return <Icon className={className} aria-hidden="true" />;
}
