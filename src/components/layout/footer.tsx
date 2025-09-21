import Link from 'next/link';
import { Mail, Phone } from 'lucide-react';
import Image from 'next/image';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Image src="/SOFTRAPOLATE(1).png" alt="Softrapolate Logo" width={40} height={40} className="transition-transform duration-300 hover:rotate-12" />
              <span className="text-xl font-bold font-headline">SOFTRAPOLATE</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Empowering businesses with intelligent and accessible software solutions.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider font-headline">Navigation</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="#services" className="text-sm text-muted-foreground hover:text-primary">Services</Link></li>
              <li><Link href="#about" className="text-sm text-muted-foreground hover:text-primary">About Us</Link></li>
              <li><Link href="#contact" className="text-sm text-muted-foreground hover:text-primary">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider font-headline">Legal</h3>
            <ul className="mt-4 space-y-2">
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</a></li>
              <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider font-headline">Contact Us</h3>
            <ul className="mt-4 space-y-2">
              <li className="flex items-center">
                <Mail className="h-4 w-4 mr-2 flex-shrink-0" />
                <a href="mailto:sohail.khan@softrapolate.com" className="text-sm text-muted-foreground hover:text-primary">sohail.khan@softrapolate.com</a>
              </li>
              <li className="flex items-center">
                <Phone className="h-4 w-4 mr-2 flex-shrink-0" />
                <a href="tel:+14703855850" className="text-sm text-muted-foreground hover:text-primary">+1 (470) 385-5850</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">&copy; {currentYear} SOFTRAPOLATE Reimagined. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
