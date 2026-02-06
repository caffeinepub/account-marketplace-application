import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ShieldCheck, MessageCircle, Clock, Star } from 'lucide-react';

export function TrustSection() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-card/20 to-background">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Why Choose <span className="text-accent-primary">GameVault</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Your trusted marketplace for gaming accounts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* How It Works */}
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center mb-4">
                <ShieldCheck className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-xl">How It Works</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-3">
                <div className="shrink-0 w-6 h-6 rounded-full bg-accent-primary/20 text-accent-primary flex items-center justify-center text-sm font-bold">
                  1
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Browse Listings</h4>
                  <p className="text-sm text-muted-foreground">
                    Search through thousands of verified accounts
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="shrink-0 w-6 h-6 rounded-full bg-accent-primary/20 text-accent-primary flex items-center justify-center text-sm font-bold">
                  2
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Secure Purchase</h4>
                  <p className="text-sm text-muted-foreground">
                    Complete your transaction safely with buyer protection
                  </p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="shrink-0 w-6 h-6 rounded-full bg-accent-primary/20 text-accent-primary flex items-center justify-center text-sm font-bold">
                  3
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Instant Delivery</h4>
                  <p className="text-sm text-muted-foreground">
                    Receive your account details immediately
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Testimonials */}
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent-secondary to-accent-primary flex items-center justify-center mb-4">
                <MessageCircle className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-xl">Testimonials</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-accent-secondary text-accent-secondary"
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground italic">
                  "Best marketplace for game accounts! Fast delivery and great support."
                </p>
                <p className="text-sm font-semibold">- Alex M.</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-accent-secondary text-accent-secondary"
                    />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground italic">
                  "Verified sellers only. I feel safe buying here. Highly recommended!"
                </p>
                <p className="text-sm font-semibold">- Sarah K.</p>
              </div>
            </CardContent>
          </Card>

          {/* 24/7 Support */}
          <Card className="border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center mb-4">
                <Clock className="h-6 w-6 text-white" />
              </div>
              <CardTitle className="text-xl">24/7 Support</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">
                Our dedicated support team is available around the clock to assist you with any questions or concerns.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent-primary" />
                  <span className="text-sm">Live chat support</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent-primary" />
                  <span className="text-sm">Email support within 1 hour</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent-primary" />
                  <span className="text-sm">Comprehensive help center</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent-primary" />
                  <span className="text-sm">Dispute resolution service</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
