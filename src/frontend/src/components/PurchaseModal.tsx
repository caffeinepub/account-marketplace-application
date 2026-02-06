import { useEffect } from 'react';
import { X } from 'lucide-react';

interface PurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  accountTitle: string;
  accountPrice: string;
}

export function PurchaseModal({ isOpen, onClose, accountTitle, accountPrice }: PurchaseModalProps) {
  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // Close modal on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const paymentMethods = [
    {
      name: 'Bank Transfer',
      icon: '/assets/generated/bank-transfer-icon.dim_64x64.png',
    },
    {
      name: 'E-Wallet',
      icon: '/assets/generated/e-wallet-icon.dim_64x64.png',
    },
    {
      name: 'QRIS',
      icon: '/assets/generated/qris-icon.dim_64x64.png',
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-background/95 backdrop-blur-sm" />

      {/* Modal content */}
      <div
        className="relative w-full max-w-lg bg-card border border-border/50 rounded-xl shadow-2xl shadow-accent-primary/10 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full bg-background/50 hover:bg-accent-primary/20 text-muted-foreground hover:text-accent-primary transition-all duration-200 hover:scale-110"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal header */}
        <div className="p-6 pb-4 border-b border-border/50">
          <h2 className="text-2xl font-bold mb-2">Complete Your Purchase</h2>
          <p className="text-sm text-muted-foreground">
            Secure your account today
          </p>
        </div>

        {/* Modal body */}
        <div className="p-6 space-y-6">
          {/* Account details */}
          <div className="bg-background/50 rounded-lg p-4 border border-border/50">
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1">
                <p className="text-xs text-muted-foreground mb-1">Account</p>
                <p className="font-semibold text-base">{accountTitle}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground mb-1">Price</p>
                <p className="text-2xl font-bold text-accent-primary">{accountPrice}</p>
              </div>
            </div>
          </div>

          {/* Payment methods */}
          <div>
            <h3 className="font-semibold mb-4 text-sm">Select Payment Method</h3>
            <div className="grid grid-cols-3 gap-3">
              {paymentMethods.map((method) => (
                <button
                  key={method.name}
                  className="group flex flex-col items-center justify-center p-4 rounded-lg border-2 border-border/50 bg-background/30 hover:border-accent-primary hover:bg-accent-primary/5 transition-all duration-300 hover:scale-105"
                >
                  <div className="w-12 h-12 mb-2 flex items-center justify-center">
                    <img
                      src={method.icon}
                      alt={method.name}
                      className="w-full h-full object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                  </div>
                  <span className="text-xs font-medium text-center text-muted-foreground group-hover:text-foreground transition-colors">
                    {method.name}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Instructions */}
          <div className="bg-accent-primary/5 border border-accent-primary/20 rounded-lg p-4">
            <p className="text-sm text-center text-muted-foreground">
              Please follow the steps to complete your secure transaction.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
