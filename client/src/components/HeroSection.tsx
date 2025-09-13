import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, Brain, Shield, TrendingUp, FileText, MessageSquare } from "lucide-react";
import heroImage from '@assets/generated_images/Property_analytics_hero_image_8ecb352d.png';

interface HeroSectionProps {
  onGetStarted?: () => void;
  onLearnMore?: () => void;
}

export default function HeroSection({ onGetStarted, onLearnMore }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage}
          alt="AI-powered property analysis"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/70" />
      </div>
      
      {/* Content */}
      <div className="relative container mx-auto px-6 py-24 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left column - Text content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <Badge variant="secondary" className="w-fit">
                <Brain className="h-3 w-3 mr-2" />
                AI-Powered Intelligence
              </Badge>
              
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight" data-testid="text-hero-title">
                Unlock Every
                <span className="text-primary block">Property Secret</span>
                with House DNA
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-2xl" data-testid="text-hero-description">
                Revolutionary AI platform that analyzes property history, documents, images, and surveys to provide comprehensive insights for buyers, sellers, and trade professionals.
              </p>
            </div>
            
            {/* Feature highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <Shield className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Risk Assessment</h3>
                  <p className="text-sm text-muted-foreground">AI-powered structural analysis</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <FileText className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Complete History</h3>
                  <p className="text-sm text-muted-foreground">Full property documentation</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <MessageSquare className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">AI Chat Advisor</h3>
                  <p className="text-sm text-muted-foreground">Ask anything about properties</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold">Market Insights</h3>
                  <p className="text-sm text-muted-foreground">Live market data integration</p>
                </div>
              </div>
            </div>
            
            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                onClick={onGetStarted}
                data-testid="button-get-started"
              >
                <Search className="h-5 w-5 mr-2" />
                Start Property Search
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                onClick={onLearnMore}
                className="bg-background/50 backdrop-blur border-border/50"
                data-testid="button-learn-more"
              >
                Learn More
              </Button>
            </div>
            
            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-8 border-t border-border/20">
              <div>
                <div className="text-2xl font-bold text-primary" data-testid="stat-properties">50,000+</div>
                <div className="text-sm text-muted-foreground">Properties Analyzed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary" data-testid="stat-accuracy">99.2%</div>
                <div className="text-sm text-muted-foreground">AI Accuracy Rate</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary" data-testid="stat-documents">1.5TB</div>
                <div className="text-sm text-muted-foreground">Property Data</div>
              </div>
            </div>
          </div>
          
          {/* Right column - Visual elements */}
          <div className="relative">
            {/* Floating cards for visual interest */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-4 right-4 bg-card/90 backdrop-blur p-3 rounded-lg border shadow-lg">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="text-xs font-medium">Low Risk Property</span>
                </div>
              </div>
              
              <div className="absolute bottom-8 left-4 bg-card/90 backdrop-blur p-3 rounded-lg border shadow-lg">
                <div className="flex items-center gap-2">
                  <Brain className="h-4 w-4 text-primary" />
                  <span className="text-xs font-medium">AI Analysis Complete</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}