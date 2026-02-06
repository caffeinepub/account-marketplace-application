import { useNavigate, useParams } from '@tanstack/react-router';
import { useState } from 'react';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Table, TableBody, TableCell, TableRow } from '../components/ui/table';
import { ShieldCheck, MessageCircle, ArrowLeft, Clock, Key, Sparkles } from 'lucide-react';
import { PurchaseModal } from '../components/PurchaseModal';
import { allAccountListings } from '../lib/mockData';

export function AccountDetailPage() {
  const { accountId } = useParams({ from: '/account/$accountId' });
  const navigate = useNavigate();
  const [selectedImage, setSelectedImage] = useState(0);
  const [isPurchaseModalOpen, setIsPurchaseModalOpen] = useState(false);

  const account = allAccountListings.find((acc) => acc.id === Number(accountId));

  if (!account) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-background to-card/20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Account Not Found</h1>
          <Button onClick={() => navigate({ to: '/browse' })}>
            Back to Browse
          </Button>
        </div>
      </div>
    );
  }

  const thumbnails = account.thumbnails || [
    '/assets/generated/account-main-screenshot.dim_800x600.png',
    '/assets/generated/account-skins-thumbnail.dim_200x150.png',
    '/assets/generated/account-emblems-thumbnail.dim_200x150.png',
    '/assets/generated/account-stats-thumbnail.dim_200x150.png',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card/20">
      <div className="container py-8 md:py-12">
        {/* Back Button */}
        <Button
          variant="ghost"
          className="mb-6 text-muted-foreground hover:text-foreground"
          onClick={() => navigate({ to: '/browse' })}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Browse
        </Button>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Images and Specifications */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card className="border-border/50 bg-card/50 backdrop-blur overflow-hidden">
              <CardContent className="p-6">
                {/* Main Image */}
                <div className="relative aspect-video mb-4 rounded-lg overflow-hidden bg-background/50">
                  <img
                    src={thumbnails[selectedImage]}
                    alt={`${account.game} screenshot ${selectedImage + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                </div>

                {/* Thumbnails */}
                <div className="grid grid-cols-4 gap-3">
                  {thumbnails.map((thumb: string, index: number) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className={`relative aspect-video rounded-lg overflow-hidden transition-all duration-300 ${
                        selectedImage === index
                          ? 'ring-2 ring-accent-primary scale-105'
                          : 'opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={thumb}
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Specifications Table */}
            <Card className="border-border/50 bg-card/50 backdrop-blur">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-background/50 flex items-center justify-center">
                    <img
                      src={account.logo}
                      alt={account.game}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold">{account.game}</h2>
                    <Badge variant="secondary" className="mt-1">
                      {account.rank}
                    </Badge>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableBody>
                    {account.specifications && Object.entries(account.specifications).map(([key, value]) => (
                      <TableRow key={key} className="border-border/50">
                        <TableCell className="font-medium text-muted-foreground">
                          {key}
                        </TableCell>
                        <TableCell className="text-right font-semibold">
                          {value}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Premium Assets Section */}
            {account.premiumAssets && account.premiumAssets.length > 0 && (
              <Card className="border-border/50 bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 backdrop-blur">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-accent-primary">
                    <Sparkles className="h-5 w-5" />
                    Premium Assets
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {account.premiumAssets.map((asset, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-3 rounded-lg bg-background/50 border border-accent-primary/20"
                      >
                        <div className="w-2 h-2 rounded-full bg-accent-primary mt-2 shrink-0" />
                        <p className="text-sm font-medium">{asset}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Account Details Section */}
            <Card className="border-border/50 bg-card/50 backdrop-blur">
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Login Type */}
                  {account.loginType && (
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-accent-primary/10 flex items-center justify-center shrink-0">
                        <Key className="h-5 w-5 text-accent-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Login Type</p>
                        <p className="font-semibold">{account.loginType}</p>
                      </div>
                    </div>
                  )}

                  {/* Delivery Time */}
                  {account.deliveryTime && (
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-accent-secondary/10 flex items-center justify-center shrink-0">
                        <Clock className="h-5 w-5 text-accent-secondary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Delivery Time</p>
                        <p className="font-semibold">{account.deliveryTime}</p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Seller Info and CTA */}
          <div className="space-y-6">
            {/* Price Card */}
            <Card className="border-border/50 bg-card/50 backdrop-blur sticky top-8">
              <CardContent className="p-6 space-y-6">
                {/* Price */}
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Price</p>
                  <p className="text-4xl font-bold text-accent-primary">
                    ${account.price.toFixed(2)}
                  </p>
                </div>

                {/* Seller Information */}
                <div className="pt-6 border-t border-border/50">
                  <p className="text-sm text-muted-foreground mb-3">Seller</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center text-white font-bold">
                        {account.seller ? account.seller.charAt(0) : 'S'}
                      </div>
                      <div>
                        <p className="font-semibold">{account.seller || 'Verified Seller'}</p>
                        <p className="text-xs text-muted-foreground">
                          Member since 2024
                        </p>
                      </div>
                    </div>
                    {account.verified && (
                      <Badge className="bg-accent-primary/10 text-accent-primary border-accent-primary/20">
                        <ShieldCheck className="h-3 w-3 mr-1" />
                        Verified
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Call to Action Buttons */}
                <div className="space-y-3 pt-6 border-t border-border/50">
                  <Button
                    onClick={() => setIsPurchaseModalOpen(true)}
                    className="w-full h-12 text-base font-semibold bg-gradient-to-r from-accent-primary to-accent-secondary hover:opacity-90 transition-opacity"
                    size="lg"
                  >
                    Buy Now
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full h-12 text-base font-semibold border-accent-primary/50 text-accent-primary hover:bg-accent-primary/10"
                    size="lg"
                  >
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Chat with Seller
                  </Button>
                </div>

                {/* Trust Badges */}
                <div className="pt-6 border-t border-border/50 space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <ShieldCheck className="h-4 w-4 text-accent-primary" />
                    <span>Secure Payment</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <ShieldCheck className="h-4 w-4 text-accent-primary" />
                    <span>Buyer Protection</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <ShieldCheck className="h-4 w-4 text-accent-primary" />
                    <span>24/7 Support</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Purchase Modal */}
      <PurchaseModal
        isOpen={isPurchaseModalOpen}
        onClose={() => setIsPurchaseModalOpen(false)}
        accountTitle={`${account.game} - ${account.rank}`}
        accountPrice={`$${account.price.toFixed(2)}`}
      />
    </div>
  );
}
