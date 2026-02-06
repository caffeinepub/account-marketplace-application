import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Button } from '../components/ui/button';
import { PlusCircle, Upload } from 'lucide-react';

export function SellerDashboardPage() {
  const [formData, setFormData] = useState({
    gameTitle: '',
    price: '',
    description: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Mock submission - show success message
    alert('Account listing created successfully!');
    // Reset form
    setFormData({
      gameTitle: '',
      price: '',
      description: '',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card/20">
      <div className="container py-8 md:py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Seller <span className="text-accent-primary">Dashboard</span>
          </h1>
          <p className="text-muted-foreground">
            Create and manage your account listings
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <Card className="border-border/50 bg-card/50 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PlusCircle className="h-5 w-5 text-accent-primary" />
                  Create Account Listing
                </CardTitle>
                <CardDescription>
                  Fill in the details below to list your gaming account for sale
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Game Title */}
                  <div className="space-y-2">
                    <Label htmlFor="gameTitle">Game Title *</Label>
                    <Select
                      value={formData.gameTitle}
                      onValueChange={(value) =>
                        setFormData({ ...formData, gameTitle: value })
                      }
                    >
                      <SelectTrigger
                        id="gameTitle"
                        className="bg-background/50 border-border/50"
                      >
                        <SelectValue placeholder="Select a game" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mobile-legends">Mobile Legends</SelectItem>
                        <SelectItem value="free-fire">Free Fire</SelectItem>
                        <SelectItem value="pubg-mobile">PUBG Mobile</SelectItem>
                        <SelectItem value="genshin-impact">Genshin Impact</SelectItem>
                        <SelectItem value="cod-mobile">COD Mobile</SelectItem>
                        <SelectItem value="valorant">Valorant</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Price */}
                  <div className="space-y-2">
                    <Label htmlFor="price">Price (USD) *</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                        $
                      </span>
                      <Input
                        id="price"
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        value={formData.price}
                        onChange={(e) =>
                          setFormData({ ...formData, price: e.target.value })
                        }
                        className="pl-7 bg-background/50 border-border/50"
                        required
                      />
                    </div>
                  </div>

                  {/* Description */}
                  <div className="space-y-2">
                    <Label htmlFor="description">Description *</Label>
                    <Textarea
                      id="description"
                      placeholder="Describe your account details, rank, items, skins, etc..."
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      className="min-h-[150px] bg-background/50 border-border/50 resize-none"
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      Provide detailed information about your account to attract buyers
                    </p>
                  </div>

                  {/* Account Details (Optional) */}
                  <div className="space-y-4 pt-4 border-t border-border/50">
                    <h3 className="font-semibold text-sm">Additional Details (Optional)</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="rank">Rank/Level</Label>
                        <Input
                          id="rank"
                          placeholder="e.g., Mythic Glory, AR 58"
                          className="bg-background/50 border-border/50"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="server">Server/Region</Label>
                        <Input
                          id="server"
                          placeholder="e.g., NA, EU, Asia"
                          className="bg-background/50 border-border/50"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <div className="flex gap-4 pt-4">
                    <Button
                      type="submit"
                      className="flex-1 bg-gradient-to-r from-accent-primary to-accent-secondary hover:opacity-90 transition-opacity"
                    >
                      Create Listing
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() =>
                        setFormData({ gameTitle: '', price: '', description: '' })
                      }
                    >
                      Clear
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Tips */}
          <div className="space-y-6">
            <Card className="border-border/50 bg-card/50 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-lg">Listing Tips</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm">
                <div className="space-y-2">
                  <h4 className="font-semibold text-accent-primary">Be Detailed</h4>
                  <p className="text-muted-foreground">
                    Include all relevant information about your account such as rank, items, skins, and achievements.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-accent-primary">Price Competitively</h4>
                  <p className="text-muted-foreground">
                    Research similar accounts to set a fair and competitive price.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-accent-primary">Add Screenshots</h4>
                  <p className="text-muted-foreground">
                    High-quality screenshots help buyers see the value of your account.
                  </p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-accent-primary">Be Honest</h4>
                  <p className="text-muted-foreground">
                    Accurate descriptions build trust and lead to successful sales.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50 bg-card/50 backdrop-blur">
              <CardHeader>
                <CardTitle className="text-lg">Upload Screenshots</CardTitle>
                <CardDescription>Add images of your account</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-border/50 rounded-lg p-8 text-center hover:border-accent-primary/50 transition-colors cursor-pointer">
                  <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground mb-1">
                    Click to upload or drag and drop
                  </p>
                  <p className="text-xs text-muted-foreground">
                    PNG, JPG up to 10MB
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
