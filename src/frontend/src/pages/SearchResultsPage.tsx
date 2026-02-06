import { useMemo, useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Search, Filter, ShieldCheck } from 'lucide-react';
import { useSearchStore } from '../lib/searchStore';
import { allAccountListings, filterListings } from '../lib/mockData';
import { PurchaseModal } from '../components/PurchaseModal';

export function SearchResultsPage() {
  const navigate = useNavigate();
  const { searchQuery, selectedGame, setSearchQuery, setSelectedGame } = useSearchStore();
  const [priceRange, setPriceRange] = useState('all');
  const [isPurchaseModalOpen, setIsPurchaseModalOpen] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState<{ title: string; price: string } | null>(null);

  const filteredListings = useMemo(() => {
    return filterListings(allAccountListings, searchQuery, selectedGame, priceRange);
  }, [searchQuery, selectedGame, priceRange]);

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
      <div className="min-h-screen bg-gradient-to-b from-background to-card/20">
        <div className="container py-8 md:py-12">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Browse <span className="text-accent-primary">Accounts</span>
            </h1>
            <p className="text-muted-foreground">
              Find your perfect gaming account from our verified sellers
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-8 space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search for accounts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 h-12 bg-card/50 border-border/50 focus:border-accent-primary"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex items-center gap-2 flex-1">
                <Filter className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm font-medium">Filters:</span>
              </div>
              
              <Select value={selectedGame} onValueChange={setSelectedGame}>
                <SelectTrigger className="w-full md:w-[200px] bg-card/50 border-border/50">
                  <SelectValue placeholder="Game Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Games</SelectItem>
                  <SelectItem value="mobile-legends">Mobile Legends</SelectItem>
                  <SelectItem value="free-fire">Free Fire</SelectItem>
                  <SelectItem value="pubg-mobile">PUBG Mobile</SelectItem>
                  <SelectItem value="genshin-impact">Genshin Impact</SelectItem>
                  <SelectItem value="valorant">Valorant</SelectItem>
                  <SelectItem value="cod-mobile">COD Mobile</SelectItem>
                </SelectContent>
              </Select>

              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="w-full md:w-[200px] bg-card/50 border-border/50">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Prices</SelectItem>
                  <SelectItem value="0-100">$0 - $100</SelectItem>
                  <SelectItem value="100-200">$100 - $200</SelectItem>
                  <SelectItem value="200-300">$200 - $300</SelectItem>
                  <SelectItem value="300+">$300+</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Results Count */}
          <div className="mb-6">
            <p className="text-sm text-muted-foreground">
              Showing <span className="text-foreground font-medium">{filteredListings.length}</span> result{filteredListings.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Listings Grid */}
          {filteredListings.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg mb-4">No accounts found matching your criteria.</p>
              <Button
                variant="outline"
                className="border-accent-primary/50 text-accent-primary hover:bg-accent-primary/10"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedGame('all');
                  setPriceRange('all');
                }}
              >
                Clear All Filters
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredListings.map((listing) => (
                <Card
                  key={listing.id}
                  className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:border-accent-primary/50"
                >
                  {/* Glow Effect */}
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-accent-primary to-accent-secondary rounded-lg blur opacity-0 group-hover:opacity-20 transition duration-300" />
                  
                  <CardHeader className="relative pb-3">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg overflow-hidden bg-background/50 flex items-center justify-center shrink-0">
                          <img
                            src={listing.logo}
                            alt={listing.game}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <CardTitle className="text-base mb-1">{listing.game}</CardTitle>
                          <Badge variant="secondary" className="text-xs">
                            {listing.rank}
                          </Badge>
                        </div>
                      </div>
                      {listing.verified && (
                        <Badge className="bg-accent-primary/10 text-accent-primary border-accent-primary/20 shrink-0">
                          <ShieldCheck className="h-3 w-3 mr-1" />
                          Verified
                        </Badge>
                      )}
                    </div>
                  </CardHeader>

                  <CardContent className="relative space-y-4">
                    {/* Account Details */}
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      {listing.game === 'Mobile Legends' && (
                        <>
                          <div>
                            <span className="text-muted-foreground">Heroes:</span>
                            <span className="ml-2 font-medium">{listing.heroes}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Skins:</span>
                            <span className="ml-2 font-medium">{listing.skins}</span>
                          </div>
                        </>
                      )}
                      {listing.game === 'Free Fire' && (
                        <>
                          <div>
                            <span className="text-muted-foreground">Level:</span>
                            <span className="ml-2 font-medium">{listing.level}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Diamonds:</span>
                            <span className="ml-2 font-medium">{listing.diamonds}</span>
                          </div>
                        </>
                      )}
                      {listing.game === 'PUBG Mobile' && (
                        <>
                          <div>
                            <span className="text-muted-foreground">Tier:</span>
                            <span className="ml-2 font-medium">{listing.tier}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Skins:</span>
                            <span className="ml-2 font-medium">{listing.skins}</span>
                          </div>
                        </>
                      )}
                      {listing.game === 'Genshin Impact' && (
                        <>
                          <div>
                            <span className="text-muted-foreground">Characters:</span>
                            <span className="ml-2 font-medium">{listing.characters}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Weapons:</span>
                            <span className="ml-2 font-medium">{listing.weapons}</span>
                          </div>
                        </>
                      )}
                      {listing.game === 'Valorant' && (
                        <>
                          <div>
                            <span className="text-muted-foreground">Agents:</span>
                            <span className="ml-2 font-medium">{listing.agents}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Skins:</span>
                            <span className="ml-2 font-medium">{listing.skins}</span>
                          </div>
                        </>
                      )}
                      {listing.game === 'COD Mobile' && (
                        <>
                          <div>
                            <span className="text-muted-foreground">Level:</span>
                            <span className="ml-2 font-medium">{listing.level}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Weapons:</span>
                            <span className="ml-2 font-medium">{listing.weapons_cod}</span>
                          </div>
                        </>
                      )}
                    </div>

                    {/* Price and Action */}
                    <div className="flex items-center justify-between pt-4 border-t border-border/50">
                      <div>
                        <p className="text-2xl font-bold text-accent-primary">
                          ${listing.price.toFixed(2)}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleViewDetails(listing.id)}
                          variant="outline"
                          size="sm"
                          className="border-accent-primary/50 text-accent-primary hover:bg-accent-primary/10"
                        >
                          View
                        </Button>
                        <Button
                          onClick={() => handleBuyNow(listing.game, listing.rank, listing.price)}
                          size="sm"
                          className="bg-gradient-to-r from-accent-primary to-accent-secondary hover:opacity-90 transition-opacity"
                        >
                          Buy Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>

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
