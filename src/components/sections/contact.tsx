import { Mail, Phone, MapPin } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import GoogleMap from '@/components/google-map';

export function Contact() {
  return (
    <section id="contact" className="w-full py-16 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="max-w-2xl mx-auto text-center space-y-4 mb-12">
          <h2 className="text-3xl font-bold font-headline tracking-tighter sm:text-4xl md:text-5xl">Get in Touch</h2>
          <p className="text-muted-foreground md:text-lg">
            Have a project in mind or just want to say hello? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-2xl font-bold font-headline">Contact Information</h3>
              <div className="space-y-3 text-muted-foreground">
                <p className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <a href="mailto:sohail.khan@softrapolate.com" className="hover:text-primary">sohail.khan@softrapolate.com</a>
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <a href="tel:+14703855850" className="hover:text-primary">+1 (470) 385-5850</a>
                </p>
                <p className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span>953 Catamaran Ct, Alpharetta GA 30005</span>
                </p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden h-[400px]">
              <GoogleMap />
            </div>
          </div>
          <div className="flex flex-col justify-center">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
