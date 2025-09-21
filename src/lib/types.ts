import type { LucideIcon } from 'lucide-react';

export type Service = {
  iconName: string;
  title: string;
  description: string;
};

export type Value = {
  icon: LucideIcon;
  title: string;
  description: string;
};

export type TeamMember = {
  id: string;
  name: string;
  role: string;
};
