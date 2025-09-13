import PropertySearch from '../PropertySearch';

export default function PropertySearchExample() {
  return (
    <div className="max-w-4xl">
      <PropertySearch 
        onSearch={(filters) => console.log('Search filters:', filters)}
        onQRScan={() => console.log('QR scan requested')}
      />
    </div>
  );
}