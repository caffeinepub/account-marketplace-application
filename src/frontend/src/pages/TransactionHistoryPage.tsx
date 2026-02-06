import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { mockTransactions } from '@/lib/mockData';
import { Calendar, Package } from 'lucide-react';
import { ReceiptModal } from '@/components/ReceiptModal';

export function TransactionHistoryPage() {
  const [selectedTransaction, setSelectedTransaction] = useState<typeof mockTransactions[0] | null>(null);
  const [isReceiptModalOpen, setIsReceiptModalOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return 'bg-green-500/20 text-green-400 border-green-500/50 hover:bg-green-500/30';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50 hover:bg-yellow-500/30';
      case 'canceled':
        return 'bg-red-500/20 text-red-400 border-red-500/50 hover:bg-red-500/30';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const handleTransactionClick = (transaction: typeof mockTransactions[0]) => {
    if (transaction.status === 'Completed' && transaction.loginEmail && transaction.password) {
      setSelectedTransaction(transaction);
      setIsReceiptModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8 md:py-12">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent mb-2">
            Transaction History
          </h1>
          <p className="text-muted-foreground">
            View all your past transactions and order details
          </p>
        </div>

        {/* Transaction List */}
        <div className="space-y-4">
          {mockTransactions.map((transaction) => (
            <Card
              key={transaction.orderId}
              className={`border-border/40 bg-card/50 backdrop-blur hover:border-accent-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent-primary/10 ${
                transaction.status === 'Completed' ? 'cursor-pointer' : ''
              }`}
              onClick={() => handleTransactionClick(transaction)}
            >
              <CardContent className="p-4 md:p-6">
                <div className="flex flex-col md:flex-row md:items-center gap-4">
                  {/* Game Thumbnail */}
                  <div className="shrink-0">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden bg-muted border border-border/40">
                      <img
                        src={transaction.gameLogo}
                        alt={transaction.gameTitle}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  {/* Transaction Details */}
                  <div className="flex-1 space-y-2">
                    {/* Order ID and Status */}
                    <div className="flex flex-wrap items-center gap-2 md:gap-3">
                      <h3 className="text-lg md:text-xl font-semibold text-foreground">
                        {transaction.orderId}
                      </h3>
                      <Badge
                        variant="outline"
                        className={`${getStatusColor(transaction.status)} font-medium`}
                      >
                        {transaction.status}
                      </Badge>
                    </div>

                    {/* Item Summary */}
                    <div className="flex items-start gap-2">
                      <Package className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {transaction.accountTitle}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {transaction.gameTitle}
                        </p>
                      </div>
                    </div>

                    {/* Date and Time */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      <span>{transaction.date}</span>
                      <span className="text-muted-foreground/60">•</span>
                      <span>{transaction.time}</span>
                    </div>

                    {/* View Receipt hint for completed transactions */}
                    {transaction.status === 'Completed' && (
                      <p className="text-xs text-accent-primary/80 mt-2">
                        Click to view receipt and credentials
                      </p>
                    )}
                  </div>

                  {/* Price */}
                  <div className="shrink-0 text-right md:text-left">
                    <p className="text-2xl font-bold bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
                      ${transaction.price.toFixed(2)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State (if no transactions) */}
        {mockTransactions.length === 0 && (
          <Card className="border-border/40 bg-card/50 backdrop-blur">
            <CardContent className="p-12 text-center">
              <Package className="h-16 w-16 mx-auto mb-4 text-muted-foreground/50" />
              <h3 className="text-xl font-semibold text-foreground mb-2">
                No Transactions Yet
              </h3>
              <p className="text-muted-foreground">
                Your transaction history will appear here once you make a purchase.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Receipt Modal */}
      {selectedTransaction && (
        <ReceiptModal
          isOpen={isReceiptModalOpen}
          onClose={() => {
            setIsReceiptModalOpen(false);
            setSelectedTransaction(null);
          }}
          orderId={selectedTransaction.orderId}
          gameTitle={selectedTransaction.gameTitle}
          price={selectedTransaction.price}
          loginEmail={selectedTransaction.loginEmail || ''}
          password={selectedTransaction.password || ''}
        />
      )}
    </div>
  );
}
