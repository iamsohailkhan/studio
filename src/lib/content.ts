import type { Service, Value, TeamMember } from './types';
import {
  Bot,
  Server,
  Briefcase,
  BrainCircuit,
  Lightbulb,
  ShieldCheck,
  HeartHandshake,
  Gem,
} from 'lucide-react';

export const services: Service[] = [
  {
    icon: Bot,
    title: 'AI Website Building',
    description:
      'Create stunning, intelligent websites in minutes. Our AI-powered platform understands your needs and builds a professional online presence for you, no coding required.',
  },
  {
    icon: Server,
    title: 'Hosting Solutions',
    description:
      'Reliable, scalable, and secure hosting that grows with your business. We provide optimized solutions to ensure your website is fast and always online.',
  },
  {
    icon: Briefcase,
    title: 'Business & Productivity Software',
    description:
      'Streamline your operations with our suite of smart software. From project management to customer relations, our tools are designed to boost your efficiency.',
  },
  {
    icon: BrainCircuit,
    title: 'Custom AI App Development',
    description:
      'Bring your unique ideas to life. Our expert team develops bespoke AI applications tailored to your specific business challenges and opportunities.',
  },
];

export const mission =
  'Our mission is to empower businesses with intelligent and accessible software solutions, driving innovation and growth in the digital age. We believe in the transformative power of technology and strive to make it work for everyone.';

export const values: Value[] = [
  {
    icon: Lightbulb,
    title: 'Innovation',
    description:
      'We constantly explore new frontiers in technology to deliver cutting-edge solutions that give our clients a competitive edge.',
  },
  {
    icon: ShieldCheck,
    title: 'Integrity',
    description:
      'We build trust through transparency and ethical practices, ensuring our actions always align with our promises.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer Centricity',
    description:
      'Our clients are at the heart of everything we do. We listen, we understand, and we deliver solutions that truly meet their needs.',
  },
  {
    icon: Gem,
    title: 'Excellence',
    description:
      'We are committed to the highest standards of quality in our products, services, and support, aiming for perfection in every detail.',
  },
];

export const team: TeamMember[] = [
  {
    id: 'team-member-1',
    name: 'Jane Doe',
    role: 'Chief Executive Officer',
  },
  {
    id: 'team-member-2',
    name: 'John Smith',
    role: 'Chief Technology Officer',
  },
  {
    id: 'team-member-3',
    name: 'Sarah Chen',
    role: 'Lead Designer',
  },
];
