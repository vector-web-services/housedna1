import PropertyCard from '../PropertyCard';
import heroImage from '@assets/generated_images/Sample_property_exterior_281ba3c2.png';

export default function PropertyCardExample() {
  return (
    <div className="max-w-sm">
      <PropertyCard
        id="1"
        title="Modern Family Home"
        address="123 Oak Street, Birmingham"
        price={450000}
        bedrooms={4}
        bathrooms={2.5}
        sqft={2100}
        imageUrl={heroImage}
        riskScore={25}
        propertyType="House"
        onClick={() => console.log('Property card clicked')}
      />
    </div>
  );
}