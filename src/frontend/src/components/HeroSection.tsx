import { Search } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useSearchStore } from '../lib/searchStore';
import { useNavigate } from '@tanstack/react-router';

export function HeroSection() {
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery } = useSearchStore();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate({ to: '/browse' });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <section className="relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-hero-start via-hero-middle to-hero-end opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(138,43,226,0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(255,140,0,0.1),transparent_50%)]" />
      
      <div className="container relative py-24 md:py-32 lg:py-40">
        <div className="mx-auto max-w-4xl text-center">
          {/* Hero Text */}
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl mb-6">
            <span className="block text-foreground mb-2">Find and Buy</span>
            <span className="block bg-gradient-to-r from-accent-primary via-accent-secondary to-accent-primary bg-clip-text text-transparent animate-gradient">
              Verified Game Accounts
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover premium gaming accounts from trusted sellers. Safe, secure, and instant delivery.
          </p>

          {/* Search Bar */}
          <div className="mx-auto max-w-2xl">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-accent-primary to-accent-secondary rounded-lg blur opacity-30 group-hover:opacity-50 transition duration-300" />
              <div className="relative flex items-center gap-2 bg-card rounded-lg p-2 border border-border/50">
                <Search className="h-5 w-5 text-muted-foreground ml-2" />
                <Input
                  type="text"
                  placeholder="Search for games, accounts, or sellers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="flex-1 border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
                />
                <Button 
                  onClick={handleSearch}
                  className="bg-gradient-to-r from-accent-primary to-accent-secondary hover:opacity-90 transition-opacity"
                >
                  Search
                </Button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-3 gap-4 md:gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-accent-primary">10K+</div>
              <div className="text-sm text-muted-foreground">Active Listings</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-accent-secondary">50K+</div>
              <div className="text-sm text-muted-foreground">Happy Users</div>
            </div>
            <div className="text-center">
              <div className="text-2xl md:text-3xl font-bold text-accent-primary">99.9%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
