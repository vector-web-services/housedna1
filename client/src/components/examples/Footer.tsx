import Footer from '../Footer';

export default function FooterExample() {
  return (
    <div>
      {/* Some page content to show footer in context */}
      <div className="min-h-[50vh] bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Page content above footer</p>
      </div>
      <Footer />
    </div>
  );
}