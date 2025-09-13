import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "./components/ThemeProvider";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HeroSection from "./components/HeroSection";
import PropertyDashboard from "./components/PropertyDashboard";
import ChatInterface from "./components/ChatInterface";
import QRCodeDisplay from "./components/QRCodeDisplay";
import FileUploader from "./components/FileUploader";
import NotFound from "@/pages/not-found";

function Router() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProperty, setSelectedProperty] = useState<any>(null);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <div className="space-y-12">
            <HeroSection 
              onGetStarted={() => setCurrentPage('properties')}
              onLearnMore={() => console.log('Learn more clicked')}
            />
            <div className="container mx-auto px-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold mb-4">Featured Properties</h2>
                <p className="text-muted-foreground max-w-2xl mx-auto">
                  Explore our AI-analyzed properties with comprehensive risk assessments and detailed insights.
                </p>
              </div>
              <PropertyDashboard onPropertyClick={(id) => {
                setSelectedProperty({ id, title: 'Sample Property', address: '123 Sample Street' });
                setCurrentPage('property-detail');
              }} />
            </div>
          </div>
        );
      
      case 'properties':
        return (
          <div className="container mx-auto px-6 py-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2">Property Search</h1>
              <p className="text-muted-foreground">
                Search and explore properties with AI-powered analysis and risk assessment.
              </p>
            </div>
            <PropertyDashboard onPropertyClick={(id) => {
              setSelectedProperty({ id, title: 'Sample Property', address: '123 Sample Street' });
              setCurrentPage('property-detail');
            }} />
          </div>
        );
      
      case 'property-detail':
        return (
          <div className="container mx-auto px-6 py-8">
            <div className="mb-8">
              <button 
                onClick={() => setCurrentPage('properties')}
                className="text-primary hover:underline mb-4"
                data-testid="button-back-to-properties"
              >
                ← Back to Properties
              </button>
              <h1 className="text-3xl font-bold mb-2">{selectedProperty?.title || 'Property Details'}</h1>
              <p className="text-muted-foreground">{selectedProperty?.address}</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="space-y-6">
                <ChatInterface 
                  propertyId={selectedProperty?.id}
                  propertyTitle={selectedProperty?.title}
                />
                <FileUploader propertyId={selectedProperty?.id || '1'} />
              </div>
              
              <div className="space-y-6">
                <QRCodeDisplay 
                  propertyId={selectedProperty?.id || '1'}
                  propertyTitle={selectedProperty?.title || 'Property'}
                  propertyAddress={selectedProperty?.address || 'Address'}
                />
              </div>
            </div>
          </div>
        );
      
      case 'chat':
        return (
          <div className="container mx-auto px-6 py-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2">AI Property Assistant</h1>
              <p className="text-muted-foreground">
                Get instant answers about any property in our database using AI-powered analysis.
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <ChatInterface />
            </div>
          </div>
        );
      
      case 'documents':
        return (
          <div className="container mx-auto px-6 py-8">
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2">Document Management</h1>
              <p className="text-muted-foreground">
                Upload and manage property documents, images, plans, and videos for AI analysis.
              </p>
            </div>
            
            <div className="max-w-4xl mx-auto">
              <FileUploader propertyId="general" />
            </div>
          </div>
        );
      
      default:
        return <NotFound />;
    }
  };

  return (
    <Switch>
      <Route path="/">
        {() => (
          <div className="min-h-screen flex flex-col bg-background">
            <Header onNavigate={setCurrentPage} />
            <main className="flex-1">
              {renderPage()}
            </main>
            <Footer />
          </div>
        )}
      </Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
