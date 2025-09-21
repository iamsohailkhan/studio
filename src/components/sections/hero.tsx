import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative w-full py-24 md:py-40 lg:py-48 overflow-hidden">
       <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute inset-0 bg-grid-pattern animate-grid-pan"></div>
        <div className="absolute inset-0 bg-radial-gradient"></div>
      </div>
      <div className="container relative z-10 px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-5xl font-bold font-headline tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl animated-gradient-text">
            Synthesize The Future.
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            SOFTRAPOLATE delivers intelligent software solutions that power growth and innovation. From AI-driven websites to custom applications, we build the tools for your success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30 transition-all duration-300 hover:scale-105">
              <Link href="#services">
                Explore Our Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-primary/50 text-primary hover:bg-primary/10 hover:text-primary transition-all duration-300 hover:scale-105">
              <Link href="#contact">Request a Demo</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
