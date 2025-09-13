import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { MapPin, Bed, Bath, Square, TrendingUp, AlertTriangle } from "lucide-react";

export interface PropertyCardProps {
  id: string;
  title: string;
  address: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  imageUrl: string;
  riskScore?: number;
  propertyType: string;
  onClick?: () => void;
}

export default function PropertyCard({
  title,
  address,
  price,
  bedrooms,
  bathrooms,
  sqft,
  imageUrl,
  riskScore = 0,
  propertyType,
  onClick
}: PropertyCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-GB', {
      style: 'currency',
      currency: 'GBP',
      maximumFractionDigits: 0,
    }).format(price);
  };

  const getRiskColor = (score: number) => {
    if (score < 30) return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100";
    if (score < 70) return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100";
    return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100";
  };

  const getRiskLabel = (score: number) => {
    if (score < 30) return "Low Risk";
    if (score < 70) return "Medium Risk";
    return "High Risk";
  };

  return (
    <Card className="overflow-hidden hover-elevate cursor-pointer" onClick={onClick} data-testid={`card-property-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={imageUrl}
          alt={title}
          className="w-full h-full object-cover transition-transform hover:scale-105"
          data-testid="img-property-photo"
        />
      </div>
      
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-semibold text-lg leading-tight" data-testid="text-property-title">{title}</h3>
            <div className="flex items-center gap-1 text-muted-foreground mt-1">
              <MapPin className="h-4 w-4" />
              <span className="text-sm" data-testid="text-property-address">{address}</span>
            </div>
          </div>
          <Badge variant="secondary" className="text-xs" data-testid="badge-property-type">{propertyType}</Badge>
        </div>
      </CardHeader>

      <CardContent className="pb-3">
        <div className="text-2xl font-bold text-primary mb-3" data-testid="text-property-price">
          {formatPrice(price)}
        </div>
        
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <Bed className="h-4 w-4" />
            <span data-testid="text-bedrooms">{bedrooms}</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="h-4 w-4" />
            <span data-testid="text-bathrooms">{bathrooms}</span>
          </div>
          <div className="flex items-center gap-1">
            <Square className="h-4 w-4" />
            <span data-testid="text-sqft">{sqft.toLocaleString()} ft²</span>
          </div>
        </div>
        
        {riskScore > 0 && (
          <div className="mt-3 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Risk Assessment:</span>
            <Badge className={getRiskColor(riskScore)} data-testid="badge-risk-score">
              {riskScore < 70 ? <TrendingUp className="h-3 w-3 mr-1" /> : <AlertTriangle className="h-3 w-3 mr-1" />}
              {getRiskLabel(riskScore)}
            </Badge>
          </div>
        )}
      </CardContent>
      
      <CardFooter className="pt-0">
        <Button className="w-full" data-testid="button-view-details">
          View AI Analysis
        </Button>
      </CardFooter>
    </Card>
  );
}