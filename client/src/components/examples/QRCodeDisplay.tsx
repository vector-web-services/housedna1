import QRCodeDisplay from '../QRCodeDisplay';

export default function QRCodeDisplayExample() {
  return (
    <div className="max-w-sm">
      <QRCodeDisplay 
        propertyId="prop-123-abc"
        propertyTitle="Modern Family Home"
        propertyAddress="123 Oak Street, Birmingham, B12 8QR"
      />
    </div>
  );
}