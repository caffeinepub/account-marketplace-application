import { useMemo, useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ShieldCheck, Star } from 'lucide-react';
import { useNavigate } from '@tanstack/react-router';
import { useSearchStore } from '../lib/searchStore';
import { allAccountListings, filterListings } from '../lib/mockData';
import { PurchaseModal } from './PurchaseModal';

export function FeaturedListings() {
  const navigate = useNavigate();
  const { searchQuery, selectedGame } = useSearchStore();
  const [isPurchaseModalOpen, setIsPurchaseModalOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<{ title: string; price: string } | null>(null);

  const filteredListings = useMemo(() => {
    const filtered = filterListings(allAccountListings, searchQuery, selectedGame, 'all');
    return filtered.slice(0, 6);
  }, [searchQuery, selectedGame]);

  const handleViewDetails = (id: number) => {
    navigate({ to: '/account/$accountId', params: { accountId: String(id) } });
  };

  const handleBuyNow = (game: string, rank: string, price: number) => {
    setSelectedAccount({
      title: `${game} - ${rank}`,
      price: `$${price.toFixed(2)}`,
    });
    setIsPurchaseModalOpen(true);
  };

  return (
    <>
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {searchQuery || selectedGame !== 'all' ? 'Search ' : 'Featured '}
              <span className="text-accent-secondary">Listings</span>
            </h2>
            <p className="text-muted-foreground text-lg">
              {searchQuery || selectedGame !== 'all' 
                ? `Showing ${filteredListings.length} result${filteredListings.length !== 1 ? 's' : ''}`
                : 'Premium accounts from verified sellers'
              }
            </p>
          </div>

          {filteredListings.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg mb-4">No accounts found matching your search.</p>
              <Button
                variant="outline"
                className="border-accent-primary/50 text-accent-primary hover:bg-accent-primary/10"
                onClick={() => {
                  useSearchStore.getState().clearFilters();
                }}
              >
                Clear Filters
              </Button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredListings.map((listing) => (
                  <Card
                    key={listing.id}
                    className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur transition-all duration-300 hover:scale-[1.02] hover:border-accent-primary/50 hover:shadow-xl hover:shadow-accent-primary/10"
                  >
                    {/* Glow Effect */}
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-accent-primary to-accent-secondary rounded-lg blur opacity-0 group-hover:opacity-20 transition duration-300" />
                    
                    <CardHeader className="relative pb-0">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-16 h-16 rounded-lg overflow-hidden bg-background/50 flex items-center justify-center">
                          <img
                            src={listing.logo}
                            alt={listing.game}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        {listing.verified && (
                          <Badge className="bg-accent-primary/20 text-accent-primary border-accent-primary/30 hover:bg-accent-primary/30">
                            <ShieldCheck className="h-3 w-3 mr-1" />
                            Verified
                          </Badge>
                        )}
                      </div>
                    </CardHeader>

                    <CardContent className="relative">
                      <h3 className="font-bold text-lg mb-1 group-hover:text-accent-primary transition-colors">
                        {listing.game}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-3">{listing.rank}</p>
                      
                      <div className="flex items-center gap-1 mb-4">
                        <Star className="h-4 w-4 fill-accent-secondary text-accent-secondary" />
                        <span className="text-sm font-medium">4.9</span>
                        <span className="text-xs text-muted-foreground ml-1">(120+ reviews)</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-2xl font-bold text-accent-secondary">
                          ${listing.price.toFixed(2)}
                        </span>
                      </div>
                    </CardContent>

                    <CardFooter className="relative flex gap-2">
                      <Button
                        onClick={() => handleViewDetails(listing.id)}
                        variant="outline"
                        className="flex-1 border-accent-primary/50 text-accent-primary hover:bg-accent-primary/10"
                      >
                        View Details
                      </Button>
                      <Button
                        onClick={() => handleBuyNow(listing.game, listing.rank, listing.price)}
                        className="flex-1 bg-gradient-to-r from-accent-primary to-accent-secondary hover:opacity-90 transition-opacity"
                      >
                        Buy Now
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
              </div>

              <div className="text-center mt-12">
                <Button
                  variant="outline"
                  className="border-accent-primary/50 text-accent-primary hover:bg-accent-primary/10"
                  onClick={() => navigate({ to: '/browse' })}
                >
                  View All Listings
                </Button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Purchase Modal */}
      {selectedAccount && (
        <PurchaseModal
          isOpen={isPurchaseModalOpen}
          onClose={() => setIsPurchaseModalOpen(false)}
          accountTitle={selectedAccount.title}
          accountPrice={selectedAccount.price}
        />
      )}
    </>
  );
}
