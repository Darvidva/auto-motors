'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Menu, Phone, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SantaHat, FestiveLights } from '@/components/shared/FestiveLogoAccent';
import {
  FESTIVE_CELEBRATE_EVENT,
  SEASON_YEAR,
  isFestiveSeasonActive,
} from '@/lib/festive';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Inventory', href: '/inventory' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showFestive, setShowFestive] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setShowFestive(isFestiveSeasonActive());
  }, []);

  const triggerCelebration = () => {
    window.dispatchEvent(new CustomEvent(FESTIVE_CELEBRATE_EVENT));
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href: string) => pathname === href;

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-brand-border shadow-sm'
          : 'bg-transparent'
      )}
    >
      {showFestive && <FestiveLights />}
      <nav className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative h-14 aspect-[433/276] md:h-[70px] flex-shrink-0">
              <Image
                src="/logo.png"
                alt="DX STAR EMPORIUM"
                fill
                sizes="(max-width: 768px) 96px, 120px"
                className="object-contain"
                priority
              />
              {showFestive && (
                <SantaHat className="pointer-events-none absolute left-[76%] top-[31.5%] z-10 w-[46%] animate-hat-sway drop-shadow-md" />
              )}
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  'relative text-sm font-medium transition-colors duration-200',
                  isActive(link.href)
                    ? 'text-brand-gold'
                    : 'text-brand-dark-grey hover:text-brand-gold'
                )}
              >
                {link.name}
                {isActive(link.href) && (
                  <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-brand-gold" />
                )}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            {showFestive && (
              <button
                type="button"
                onClick={triggerCelebration}
                title={`Happy New Year ${SEASON_YEAR} — tap for fireworks!`}
                className="hidden md:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#C0392B] via-[#D4A418] to-[#B8860B] px-3.5 py-1.5 text-xs font-semibold text-white shadow-md shadow-brand-gold/30 transition-transform duration-200 hover:scale-105 shimmer-effect overflow-hidden"
              >
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                <span>Happy {SEASON_YEAR}!</span>
              </button>
            )}
            <Button
              asChild
              className="bg-brand-gold text-white hover:bg-brand-gold-dark rounded-md"
            >
              <Link href="/contact">
                <Phone className="w-4 h-4 mr-2" />
                Enquire Now
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" className="text-brand-dark">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-white border-brand-border w-full sm:max-w-md"
            >
              <SheetHeader>
                <SheetTitle className="text-brand-dark text-left">
                  Menu
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col h-full pt-8">
                {/* Mobile Logo */}
                <div className="relative h-16 aspect-[433/276] mb-8 flex-shrink-0">
                  <Image
                    src="/logo.png"
                    alt="DX STAR EMPORIUM"
                    fill
                    sizes="104px"
                    className="object-contain"
                    priority
                  />
                  {showFestive && (
                    <SantaHat className="pointer-events-none absolute left-[76%] top-[31.5%] z-10 w-[46%] animate-hat-sway drop-shadow-md" />
                  )}
                </div>
                <div className="flex flex-col gap-1">
                  {navLinks.map((link, index) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        'text-2xl font-display py-4 transition-colors duration-200 opacity-0 animate-fade-up',
                        isActive(link.href)
                          ? 'text-brand-gold'
                          : 'text-brand-dark hover:text-brand-gold'
                      )}
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
                <div className="mt-auto pb-8">
                  <Button
                    asChild
                    className="w-full bg-brand-gold text-white hover:bg-brand-gold-dark rounded-md"
                  >
                    <Link href="/contact" onClick={() => setMobileOpen(false)}>
                      <Phone className="w-4 h-4 mr-2" />
                      Enquire Now
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
