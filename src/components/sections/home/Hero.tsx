'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Play, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_HERO = {
  badge: 'New: AI-Powered Analytics',
  preTitle: 'Next-Generation Platform',
  title: 'Streamline Your Warehouse Operations with',
  titleHighlight: 'Smart ERP Solutions',
  description:
    'Complete warehouse management system designed for small businesses. Track inventory, manage orders, and optimize operations with real-time analytics.',
  primaryCTA: 'Start Free Trial',
  secondaryCTA: 'Watch Demo',
  primaryCTAHref: '/signup',
  secondaryCTAHref: '#demo',
  backgroundImage:
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1920&auto=format&fit=crop',
  showSpotlightEffect: true,
  animateOnLoad: true,
  statsLabel1: 'Efficiency',
  statsValue1: '40% Increase',
  statsLabel2: 'Accuracy',
  statsValue2: '99.9% Rate',
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isAnimated, setIsAnimated] = useState(false);

  useEffect(() => {
    if (config.animateOnLoad) {
      setTimeout(() => setIsAnimated(true), 100);
    }

    if (config.showSpotlightEffect) {
      const handleMouseMove = (e: MouseEvent) => {
        setMousePosition({ x: e.clientX, y: e.clientY });
      };
      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }
  }, [config.animateOnLoad, config.showSpotlightEffect]);

  return (
    <section id="hero" className="relative min-h-screen overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${config.backgroundImage})` }}
      />

      {/* Dark Overlay with Red Accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-red-900/60" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/50" />

      {/* Red Pattern Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(220,38,38,0.1)_1px,transparent_1px)] [background-size:32px_32px] opacity-40" />

      {/* Spotlight Effect */}
      {config.showSpotlightEffect && (
        <div
          className="pointer-events-none absolute inset-0 opacity-20 transition-opacity duration-300"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(220, 38, 38, 0.3), transparent 40%)`,
          }}
        />
      )}

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-screen flex-col items-center justify-center py-20 text-center">
          {/* Badge */}
          <div
            className={`mb-8 inline-flex transition-all duration-700 ${
              isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <div className="group flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-4 py-2 backdrop-blur-sm transition-all hover:border-red-500/50 hover:bg-red-500/20">
              <span className="inline-block h-2 w-2 rounded-full bg-red-500 animate-pulse"></span>
              <span data-editable="badge" className="text-sm font-medium text-red-400">
                {config.badge}
              </span>
            </div>
          </div>

          {/* Pre-title */}
          <div
            className={`mb-4 transition-all duration-700 delay-100 ${
              isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <span
              data-editable="preTitle"
              className="text-sm font-semibold uppercase tracking-wider text-red-400"
            >
              {config.preTitle}
            </span>
          </div>

          {/* Main Title */}
          <h1
            className={`max-w-5xl text-5xl font-bold tracking-tight transition-all duration-700 delay-200 sm:text-6xl lg:text-7xl ${
              isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <span data-editable="title" className="text-white">
              {config.title}{' '}
            </span>
            <span className="relative inline-block">
              <span
                data-editable="titleHighlight"
                className="bg-gradient-to-r from-red-500 via-red-400 to-red-600 bg-clip-text text-transparent"
              >
                {config.titleHighlight}
              </span>
              {/* Animated underline */}
              <span className="absolute -bottom-2 left-0 h-1 w-full bg-gradient-to-r from-red-500 to-red-600 opacity-60 blur-sm" />
            </span>
          </h1>

          {/* Description */}
          <p
            data-editable="description"
            className={`mt-6 max-w-3xl text-lg leading-relaxed text-gray-200 transition-all duration-700 delay-300 sm:text-xl ${
              isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            {config.description}
          </p>

          {/* CTA Buttons */}
          <div
            className={`mt-10 flex flex-col items-center gap-4 transition-all duration-700 delay-400 sm:flex-row ${
              isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <Button
              size="lg"
              className="group relative overflow-hidden bg-red-600 px-8 text-base font-semibold text-white shadow-lg shadow-red-600/25 transition-all hover:bg-red-700 hover:shadow-xl hover:shadow-red-600/30 border-0"
              onClick={() => navigate(config.primaryCTAHref)}
              data-editable-href="primaryCTAHref"
              data-href={config.primaryCTAHref}
            >
              <span className="relative z-10 flex items-center">
                <span data-editable="primaryCTA">{config.primaryCTA}</span>
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </span>
              {/* Button shine effect */}
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="border-red-500/30 bg-black/20 px-8 text-base font-semibold text-red-400 backdrop-blur-sm transition-all hover:bg-red-500/10 hover:text-red-300 hover:border-red-500/50"
              onClick={() => navigate(config.secondaryCTAHref)}
              data-editable-href="secondaryCTAHref"
              data-href={config.secondaryCTAHref}
            >
              <Play className="mr-2 h-5 w-5" />
              <span data-editable="secondaryCTA">{config.secondaryCTA}</span>
            </Button>
          </div>

          {/* Floating Stats Cards */}
          <div
            className={`mt-16 flex flex-col items-center gap-6 transition-all duration-700 delay-500 sm:flex-row ${
              isAnimated ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
          >
            <div className="rounded-xl border border-red-500/20 bg-black/60 backdrop-blur-sm p-6 shadow-2xl">
              <p
                className="text-xs text-red-400 uppercase tracking-wide font-medium"
                data-editable="statsLabel1"
              >
                {config.statsLabel1}
              </p>
              <p className="text-2xl font-bold text-white mt-2">
                <span data-editable="statsValue1">{config.statsValue1}</span>
              </p>
            </div>

            <div className="rounded-xl border border-red-500/20 bg-black/60 backdrop-blur-sm p-6 shadow-2xl">
              <p
                className="text-xs text-red-400 uppercase tracking-wide font-medium"
                data-editable="statsLabel2"
              >
                {config.statsLabel2}
              </p>
              <p className="text-2xl font-bold text-white mt-2">
                <span data-editable="statsValue2">{config.statsValue2}</span>
              </p>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="flex flex-col items-center gap-2">
              <div className="h-6 w-4 rounded-full border-2 border-red-400/50">
                <div className="mx-auto mt-1 h-2 w-1 rounded-full bg-red-400 animate-pulse"></div>
              </div>
              <span className="text-xs text-red-400/70 font-medium">Scroll</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
