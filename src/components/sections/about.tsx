import Image from 'next/image';
import { mission, values, team } from '@/lib/content';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function About() {
  return (
    <section id="about" className="w-full py-16 md:py-24 lg:py-32 bg-card">
      <div className="container px-4 md:px-6">
        {/* Mission Section */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">Our Mission</h2>
          <p className="text-muted-foreground md:text-lg">{mission}</p>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold font-headline tracking-tighter sm:text-3xl md:text-4xl text-center mb-12">Our Core Values</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="text-center">
                  <div className="inline-flex p-4 bg-primary/10 rounded-full mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h4 className="text-lg font-bold font-headline mb-2">{value.title}</h4>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Team Section */}
        <div>
          <h3 className="text-2xl font-bold font-headline tracking-tighter sm:text-3xl md:text-4xl text-center mb-12">Meet the Team</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {team.map((member) => {
              const placeholder = PlaceHolderImages.find(p => p.id === member.id);
              return (
                <Card key={member.name} className="overflow-hidden text-center border-0 shadow-none bg-transparent">
                  <CardContent className="p-0">
                    <div className="aspect-square relative w-full max-w-[250px] mx-auto mb-4">
                      {placeholder && (
                        <Image
                          src={placeholder.imageUrl}
                          alt={`Photo of ${member.name}`}
                          fill
                          className="rounded-full object-cover"
                          data-ai-hint={placeholder.imageHint}
                        />
                      )}
                    </div>
                    <h4 className="text-xl font-bold font-headline">{member.name}</h4>
                    <p className="text-accent font-medium">{member.role}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
