import { ThemeProvider } from '../ThemeProvider';
import { Button } from '@/components/ui/button';
import { useTheme } from '../ThemeProvider';

function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  
  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <Button onClick={toggleTheme} variant="outline">
      {theme === 'dark' ? '☀️' : '🌙'} {theme === 'dark' ? 'Light' : 'Dark'} Mode
    </Button>
  );
}

export default function ThemeProviderExample() {
  return (
    <ThemeProvider defaultTheme="light">
      <div className="p-8 space-y-4">
        <h3 className="text-2xl font-bold">Theme Provider Example</h3>
        <p className="text-muted-foreground">Toggle between light and dark modes:</p>
        <ThemeToggle />
      </div>
    </ThemeProvider>
  );
}