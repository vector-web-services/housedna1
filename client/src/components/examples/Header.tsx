import Header from '../Header';
import { ThemeProvider } from 'next-themes';

export default function HeaderExample() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <div className="min-h-screen bg-background">
        <Header onNavigate={(page) => console.log('Navigate to:', page)} />
        <main className="p-6">
          <p className="text-muted-foreground">Page content would go here...</p>
        </main>
      </div>
    </ThemeProvider>
  );
}