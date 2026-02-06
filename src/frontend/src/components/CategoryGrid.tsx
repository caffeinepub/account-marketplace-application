import { useNavigate } from '@tanstack/react-router';
import { Card } from './ui/card';
import { useSearchStore } from '../lib/searchStore';

const categories = [
  {
    name: 'Mobile Legends',
    slug: 'mobile-legends',
    image: '/assets/generated/mobile-legends-logo.dim_200x200.png',
    count: '2.5K+ Accounts',
  },
  {
    name: 'Free Fire',
    slug: 'free-fire',
    image: '/assets/generated/free-fire-logo.dim_200x200.png',
    count: '1.8K+ Accounts',
  },
  {
    name: 'PUBG Mobile',
    slug: 'pubg-mobile',
    image: '/assets/generated/pubg-mobile-logo.dim_200x200.png',
    count: '1.5K+ Accounts',
  },
  {
    name: 'Genshin Impact',
    slug: 'genshin-impact',
    image: '/assets/generated/genshin-impact-logo.dim_200x200.png',
    count: '3.2K+ Accounts',
  },
];

export function CategoryGrid() {
  const navigate = useNavigate();
  const { setSelectedGame, setSearchQuery } = useSearchStore();

  const handleCategoryClick = (slug: string) => {
    setSearchQuery('');
    setSelectedGame(slug);
    navigate({ to: '/browse' });
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-background to-card/20">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Browse by <span className="text-accent-primary">Game</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Choose from our wide selection of popular games
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 max-w-5xl mx-auto">
          {categories.map((category) => (
            <Card
              key={category.name}
              onClick={() => handleCategoryClick(category.slug)}
              className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur cursor-pointer transition-all duration-300 hover:scale-105 hover:border-accent-primary/50"
            >
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/0 to-accent-secondary/0 group-hover:from-accent-primary/10 group-hover:to-accent-secondary/10 transition-all duration-300" />
              <div className="absolute -inset-0.5 bg-gradient-to-r from-accent-primary to-accent-secondary rounded-lg blur opacity-0 group-hover:opacity-30 transition duration-300" />
              
              <div className="relative p-4 flex flex-col items-center gap-3">
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-lg overflow-hidden bg-background/50 flex items-center justify-center">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="text-center">
                  <h3 className="font-semibold text-sm md:text-base mb-1 group-hover:text-accent-primary transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">{category.count}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
