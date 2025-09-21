'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Sparkles, LoaderCircle } from 'lucide-react';
import type { Service } from '@/lib/types';
import { generateServiceDescription } from '@/ai/flows/generate-service-description';

interface ServiceCardProps {
  service: Omit<Service, 'iconName'>;
  children: React.ReactNode;
}

export function ServiceCard({ service, children }: ServiceCardProps) {
  const { title, description } = service;
  const [isLoading, setIsLoading] = useState(false);
  const [variations, setVariations] = useState<string[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    setVariations([]);
    try {
      const result = await generateServiceDescription({
        serviceName: title,
        currentDescription: description,
      });
      setVariations(result.variations);
      setIsDialogOpen(true);
    } catch (error) {
      console.error('Failed to generate description:', error);
      // Here you could use a toast to show an error message
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Card className="flex flex-col h-full text-center items-center bg-card/50 backdrop-blur-sm border-primary/20 glow-border rounded-xl">
        <CardHeader className="items-center">
          <div className="p-4 bg-primary/10 rounded-full mb-4 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20">
            {children}
          </div>
          <CardTitle className="font-headline text-xl">{title}</CardTitle>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col justify-between">
          <p className="text-muted-foreground text-sm mb-6">{description}</p>
          <Button variant="ghost" size="sm" onClick={handleGenerate} disabled={isLoading} className="text-accent hover:bg-accent/10 hover:text-accent">
            {isLoading ? (
              <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            Suggest Descriptions
          </Button>
        </CardContent>
      </Card>
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px] bg-background/80 backdrop-blur-md border-primary/50">
          <DialogHeader>
            <DialogTitle className="font-headline animated-gradient-text">AI Descriptions for "{title}"</DialogTitle>
            <DialogDescription>
              Here are a few alternative descriptions to make this service more compelling.
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[60vh] p-1">
            <div className="space-y-4 pr-4">
              {variations.map((variation, index) => (
                <div key={index} className="p-4 border border-primary/20 rounded-lg bg-card/50">
                  <p className="text-sm">{variation}</p>
                </div>
              ))}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    </>
  );
}
