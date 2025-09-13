import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { QrCode, Copy, Download, ExternalLink } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface QRCodeDisplayProps {
  propertyId: string;
  propertyTitle: string;
  propertyAddress: string;
}

export default function QRCodeDisplay({ propertyId, propertyTitle, propertyAddress }: QRCodeDisplayProps) {
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();
  
  // Generate QR code URL - in production this would be a proper QR code library
  const propertyUrl = `${window.location.origin}/property/${propertyId}`;
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(propertyUrl)}`;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(propertyUrl);
      toast({
        title: "URL Copied",
        description: "Property URL has been copied to clipboard",
      });
    } catch (err) {
      console.error('Failed to copy URL:', err);
    }
  };

  const handleDownloadQR = () => {
    const link = document.createElement('a');
    link.href = qrCodeUrl;
    link.download = `property-${propertyId}-qr.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast({
      title: "QR Code Downloaded",
      description: "QR code image has been saved to your device",
    });
  };

  const handlePrintQR = () => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Property QR Code - ${propertyTitle}</title>
            <style>
              body { font-family: Arial, sans-serif; text-align: center; padding: 20px; }
              .header { margin-bottom: 20px; }
              .qr-code { margin: 20px 0; }
              .footer { margin-top: 20px; font-size: 12px; color: #666; }
            </style>
          </head>
          <body>
            <div class="header">
              <h2>${propertyTitle}</h2>
              <p>${propertyAddress}</p>
              <p>Scan for AI Property Analysis</p>
            </div>
            <div class="qr-code">
              <img src="${qrCodeUrl}" alt="Property QR Code" />
            </div>
            <div class="footer">
              <p>Powered by House DNA - AI Property Intelligence</p>
              <p>${propertyUrl}</p>
            </div>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <QrCode className="h-5 w-5" />
          Property QR Code
        </CardTitle>
        <p className="text-sm text-muted-foreground">
          Generate a QR code for on-site property access
        </p>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="text-center space-y-3">
          <div className="inline-block p-4 bg-white rounded-lg border">
            <img 
              src={qrCodeUrl} 
              alt="Property QR Code"
              className="w-48 h-48 mx-auto"
              data-testid="img-qr-code"
            />
          </div>
          
          <div className="space-y-2">
            <h3 className="font-semibold" data-testid="text-property-title">{propertyTitle}</h3>
            <p className="text-sm text-muted-foreground" data-testid="text-property-address">
              {propertyAddress}
            </p>
            <Badge variant="outline" data-testid="badge-property-id">
              ID: {propertyId}
            </Badge>
          </div>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Property URL:</span>
            <Badge variant="secondary" className="font-mono text-xs flex-1 justify-start">
              <span className="truncate" data-testid="text-property-url">{propertyUrl}</span>
            </Badge>
          </div>
        </div>
        
        <div className="grid grid-cols-1 gap-2">
          <Button 
            variant="outline" 
            onClick={handleCopyUrl}
            className="w-full"
            data-testid="button-copy-url"
          >
            <Copy className="h-4 w-4 mr-2" />
            Copy Property URL
          </Button>
          
          <div className="grid grid-cols-2 gap-2">
            <Button 
              variant="outline" 
              onClick={handleDownloadQR}
              data-testid="button-download-qr"
            >
              <Download className="h-4 w-4 mr-2" />
              Download
            </Button>
            
            <Button 
              variant="outline" 
              onClick={handlePrintQR}
              data-testid="button-print-qr"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Print
            </Button>
          </div>
        </div>
        
        <div className="text-xs text-muted-foreground text-center space-y-1">
          <p>Visitors can scan this QR code on-site to access:</p>
          <ul className="space-y-1">
            <li>• AI-powered property analysis</li>
            <li>• Historical property data</li>
            <li>• Survey reports and documents</li>
            <li>• Expert insights and recommendations</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}