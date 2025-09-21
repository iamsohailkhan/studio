import { services } from '@/lib/content';
import { ServiceCard } from './service-card';
import {
  Bot,
  Server,
  Briefcase,
  BrainCircuit,
} from 'lucide-react';

const icons: { [key: string]: React.ComponentType<{ className?: string }> } = {
  Bot,
  Server,
  Briefcase,
  BrainCircuit,
};

export function Services() {
  return (
    <section id="services" className="w-full py-16 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="max-w-2xl mx-auto text-center space-y-4 mb-16">
          <h2 className="text-4xl font-bold font-headline tracking-tighter sm:text-5xl animated-gradient-text">Core Offerings</h2>
          <p className="text-muted-foreground md:text-lg">
            We provide a comprehensive suite of services to elevate your digital presence and streamline your operations.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = icons[service.iconName];
            const { iconName, ...serviceProps } = service;
            return (
              <ServiceCard key={index} service={serviceProps}>
                <Icon className="h-8 w-8 text-primary" />
              </ServiceCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
