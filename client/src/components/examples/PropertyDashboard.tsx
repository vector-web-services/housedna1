import PropertyDashboard from '../PropertyDashboard';

export default function PropertyDashboardExample() {
  return (
    <div className="container mx-auto py-6">
      <PropertyDashboard 
        onPropertyClick={(propertyId) => console.log('Navigate to property:', propertyId)}
      />
    </div>
  );
}