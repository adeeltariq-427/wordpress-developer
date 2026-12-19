import {
  Atom,
  Bot,
  Boxes,
  Braces,
  Bug,
  Code2,
  Cpu,
  Database,
  Figma,
  FileCode2,
  Gauge,
  GitBranch,
  Github,
  Globe,
  Layers,
  LayoutGrid,
  LayoutTemplate,
  Palette,
  Plug,
  Search,
  Server,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  Table2,
  Terminal,
  TrendingUp,
  Triangle,
  Wind,
  Wrench,
  type LucideProps,
} from 'lucide-react';
import type {ServiceIconKey, SkillIconKey} from '../config/portfolio';

const skillIconMap: Record<SkillIconKey, React.ComponentType<LucideProps>> = {
  code: Code2,
  palette: Palette,
  braces: Braces,
  layout: LayoutGrid,
  wind: Wind,
  atom: Atom,
  layers: Layers,
  smartphone: Smartphone,
  globe: Globe,
  boxes: Boxes,
  shoppingBag: ShoppingBag,
  store: Store,
  fileCode: FileCode2,
  database: Database,
  plug: Plug,
  terminal: Terminal,
  cpu: Cpu,
  table: Table2,
  gitBranch: GitBranch,
  github: Github,
  figma: Figma,
  triangle: Triangle,
  sparkles: Sparkles,
  server: Server,
  gauge: Gauge,
  search: Search,
  wrench: Wrench,
  bug: Bug,
  bot: Bot,
};

const serviceIconMap: Record<ServiceIconKey, React.ComponentType<LucideProps>> = {
  code: Code2,
  globe: Globe,
  store: Store,
  shoppingCart: ShoppingCart,
  figma: Figma,
  layoutTemplate: LayoutTemplate,
  wrench: Wrench,
  trendingUp: TrendingUp,
};

export function SkillIcon({
  name,
  className = 'h-4 w-4',
}: {
  name: SkillIconKey;
  className?: string;
}) {
  const IconComponent = skillIconMap[name] ?? Code2;
  return <IconComponent className={className} aria-hidden="true" />;
}

export function ServiceIcon({
  name,
  className = 'h-5 w-5',
}: {
  name: ServiceIconKey;
  className?: string;
}) {
  const IconComponent = serviceIconMap[name] ?? Code2;
  return <IconComponent className={className} aria-hidden="true" />;
}
