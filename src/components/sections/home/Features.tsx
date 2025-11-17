'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Zap, Shield, Smartphone, BarChart3 } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FEATURES = {
  badge: 'Core Features',
  mainTitle: 'Complete Warehouse Management',
  mainTitleHighlight: 'Built for Small Business Success',
  mainDescription:
    'Streamline your warehouse operations with our comprehensive ERP solution designed specifically for small businesses in logistics and manufacturing.',
  feature1Title: 'Real-Time Inventory Tracking',
  feature1Description:
    'Monitor stock levels, locations, and movements in real-time with barcode scanning and automated alerts for low stock. Get complete visibility into your warehouse operations with our advanced tracking system.',
  feature1Image:
    'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  feature2Title: 'Secure Data Protection',
  feature2Description:
    'Enterprise-grade security with encrypted data storage, role-based access controls, and complete audit trails. Your business data is protected with bank-level security measures.',
  feature2Image:
    'https://images.unsplash.com/photo-1563013544-824ae1b704d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  feature3Title: 'Mobile Warehouse App',
  feature3Description:
    'Empower your team with intuitive mobile apps for picking, packing, receiving, and inventory management on the go. Work efficiently from anywhere in your warehouse.',
  feature3Image:
    'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  feature4Title: 'Smart Analytics & Reports',
  feature4Description:
    'Track warehouse efficiency, labor productivity, and inventory turnover with automated reports and KPI dashboards. Make data-driven decisions to optimize your operations.',
  feature4Image:
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
  ctaQuestion: 'Ready to transform your warehouse operations?',
  primaryCTA: 'Start Free Trial',
  primaryCTAHref: '/trial',
  secondaryCTA: 'Book Demo',
  secondaryCTAHref: '/demo',
} as const;

type FeaturesProps = Partial<typeof DEFAULT_FEATURES>;

export default function Features(props: FeaturesProps) {
  const config = { ...DEFAULT_FEATURES, ...props };
  const navigate = useSmartNavigation();

  const features = [
    {
      icon: Zap,
      title: config.feature1Title,
      description: config.feature1Description,
      image: config.feature1Image,
    },
    {
      icon: Shield,
      title: config.feature2Title,
      description: config.feature2Description,
      image: config.feature2Image,
    },
    {
      icon: Smartphone,
      title: config.feature3Title,
      description: config.feature3Description,
      image: config.feature3Image,
    },
    {
      icon: BarChart3,
      title: config.feature4Title,
      description: config.feature4Description,
      image: config.feature4Image,
    },
  ];

  return (
    <section id="features" className="py-24 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge variant="outline" className="mb-4 px-4 py-2 border-red-200 text-red-700">
            <span data-editable="badge">{config.badge}</span>
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            <span data-editable="mainTitle">{config.mainTitle}</span>
            <span className="block bg-gradient-to-r from-red-600 to-red-800 bg-clip-text text-transparent">
              <span data-editable="mainTitleHighlight">{config.mainTitleHighlight}</span>
            </span>
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            <span data-editable="mainDescription">{config.mainDescription}</span>
          </p>
        </div>

        {/* Features Rows */}
        <div className="space-y-24">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={index}
                className={`flex flex-col ${
                  isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                } items-center gap-12 lg:gap-16`}
              >
                {/* Content */}
                <div className="flex-1 space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="size-12 rounded-xl bg-red-100 flex items-center justify-center">
                      <Icon className="size-6 text-red-600" />
                    </div>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                    <span data-editable={`feature${index + 1}Title`}>{feature.title}</span>
                  </h3>

                  <p className="text-lg text-muted-foreground leading-relaxed">
                    <span data-editable={`feature${index + 1}Description`}>
                      {feature.description}
                    </span>
                  </p>
                </div>

                {/* Image */}
                <div className="flex-1">
                  <div className="relative overflow-hidden rounded-2xl shadow-2xl group">
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-105"
                      data-editable={`feature${index + 1}Image`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-24">
          <p className="text-muted-foreground mb-6 text-lg">
            <span data-editable="ctaQuestion">{config.ctaQuestion}</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white"
              onClick={() => navigate(config.primaryCTAHref)}
              data-editable-href="primaryCTAHref"
              data-href={config.primaryCTAHref}
            >
              <span data-editable="primaryCTA">{config.primaryCTA}</span>
            </Button>
            <Button
              variant="outline"
              className="px-8 py-4 border-red-200 text-red-700 hover:bg-red-50"
              onClick={() => navigate(config.secondaryCTAHref)}
              data-editable-href="secondaryCTAHref"
              data-href={config.secondaryCTAHref}
            >
              <span data-editable="secondaryCTA">{config.secondaryCTA}</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
