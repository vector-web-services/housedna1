import { useState } from "react";
import PropertyCard from "./PropertyCard";
import PropertySearch from "./PropertySearch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  LayoutGrid, 
  List, 
  Filter,
  SortAsc,
  TrendingUp,
  Home,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

// todo: remove mock data when connecting to real API
import propertyImage1 from '@assets/generated_images/Sample_property_exterior_281ba3c2.png';
import propertyImage2 from '@assets/generated_images/Victorian_property_sample_f0e24978.png';
import propertyImage3 from '@assets/generated_images/Modern_bungalow_sample_f898c160.png';

interface PropertyDashboardProps {
  onPropertyClick?: (propertyId: string) => void;
}

export default function PropertyDashboard({ onPropertyClick }: PropertyDashboardProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('price');

  // todo: remove mock data - replace with actual API data
  const mockProperties = [
    {
      id: '1',
      title: 'Modern Family Home',
      address: '123 Oak Street, Birmingham, B12 8QR',
      price: 450000,
      bedrooms: 4,
      bathrooms: 2.5,
      sqft: 2100,
      imageUrl: propertyImage1,
      riskScore: 25,
      propertyType: 'House'
    },
    {
      id: '2',
      title: 'Victorian Terrace',
      address: '67 Victoria Road, Manchester, M14 7LA',
      price: 320000,
      bedrooms: 3,
      bathrooms: 2,
      sqft: 1800,
      imageUrl: propertyImage2,
      riskScore: 65,
      propertyType: 'House'
    },
    {
      id: '3',
      title: 'Contemporary Bungalow',
      address: '15 Garden Close, Leeds, LS6 4RT',
      price: 385000,
      bedrooms: 2,
      bathrooms: 2,
      sqft: 1400,
      imageUrl: propertyImage3,
      riskScore: 15,
      propertyType: 'Bungalow'
    },
    {
      id: '4',
      title: 'Riverside Apartment',
      address: '89 Thames View, London, SE1 9PP',
      price: 625000,
      bedrooms: 2,
      bathrooms: 1.5,
      sqft: 1200,
      imageUrl: propertyImage1,
      riskScore: 45,
      propertyType: 'Flat'
    },
    {
      id: '5',
      title: 'Country Cottage',
      address: 'Rose Cottage, Cotswolds, GL54 1AB',
      price: 275000,
      bedrooms: 3,
      bathrooms: 1.5,
      sqft: 1600,
      imageUrl: propertyImage2,
      riskScore: 85,
      propertyType: 'House'
    },
    {
      id: '6',
      title: 'City Center Penthouse',
      address: '42 High Street, Bristol, BS1 4QD',
      price: 850000,
      bedrooms: 3,
      bathrooms: 3,
      sqft: 1900,
      imageUrl: propertyImage3,
      riskScore: 20,
      propertyType: 'Flat'
    }
  ];

  const handleSearch = (filters: any) => {
    console.log('Search with filters:', filters);
    // todo: implement actual search functionality
  };

  const handleQRScan = () => {
    console.log('QR scan requested');
    // todo: implement QR scanner
  };

  const totalProperties = mockProperties.length;
  const lowRiskCount = mockProperties.filter(p => p.riskScore < 30).length;
  const mediumRiskCount = mockProperties.filter(p => p.riskScore >= 30 && p.riskScore < 70).length;
  const highRiskCount = mockProperties.filter(p => p.riskScore >= 70).length;

  return (
    <div className="space-y-6">
      {/* Search Section */}
      <PropertySearch onSearch={handleSearch} onQRScan={handleQRScan} />

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Home className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold" data-testid="stat-total-properties">{totalProperties}</p>
                <p className="text-sm text-muted-foreground">Total Properties</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 dark:bg-green-900 rounded-lg">
                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400" data-testid="stat-low-risk">{lowRiskCount}</p>
                <p className="text-sm text-muted-foreground">Low Risk</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                <TrendingUp className="h-5 w-5 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400" data-testid="stat-medium-risk">{mediumRiskCount}</p>
                <p className="text-sm text-muted-foreground">Medium Risk</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-100 dark:bg-red-900 rounded-lg">
                <AlertTriangle className="h-5 w-5 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400" data-testid="stat-high-risk">{highRiskCount}</p>
                <p className="text-sm text-muted-foreground">High Risk</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge variant="outline" data-testid="badge-results-count">
            {totalProperties} Properties Found
          </Badge>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === 'grid' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('grid')}
            data-testid="button-grid-view"
          >
            <LayoutGrid className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === 'list' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setViewMode('list')}
            data-testid="button-list-view"
          >
            <List className="h-4 w-4" />
          </Button>
          
          <div className="h-6 w-px bg-border mx-2" />
          
          <Button variant="outline" size="sm" data-testid="button-sort">
            <SortAsc className="h-4 w-4 mr-2" />
            Sort by Price
          </Button>
        </div>
      </div>

      {/* Property Grid/List */}
      <div className={
        viewMode === 'grid' 
          ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
          : "space-y-4"
      }>
        {mockProperties.map((property) => (
          <PropertyCard
            key={property.id}
            {...property}
            onClick={() => {
              console.log(`Property clicked: ${property.id}`);
              if (onPropertyClick) {
                onPropertyClick(property.id);
              }
            }}
          />
        ))}
      </div>

      {/* Load more */}
      <div className="text-center pt-8">
        <Button variant="outline" data-testid="button-load-more">
          Load More Properties
        </Button>
        <p className="text-sm text-muted-foreground mt-2">
          Showing 6 of 50+ properties
        </p>
      </div>
    </div>
  );
}