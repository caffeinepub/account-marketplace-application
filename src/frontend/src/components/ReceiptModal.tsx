import { useEffect, useState } from 'react';
import { X, Copy, Check } from 'lucide-react';

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: string;
  gameTitle: string;
  price: number;
  loginEmail: string;
  password: string;
}

export function ReceiptModal({
  isOpen,
  onClose,
  orderId,
  gameTitle,
  price,
  loginEmail,
  password,
}: ReceiptModalProps) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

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

  // Focus trap
  useEffect(() => {
    if (!isOpen) return;

    const modalElement = document.getElementById('receipt-modal');
    if (!modalElement) return;

    const focusableElements = modalElement.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    };

    modalElement.addEventListener('keydown', handleTab as EventListener);
    firstElement?.focus();

    return () => {
      modalElement.removeEventListener('keydown', handleTab as EventListener);
    };
  }, [isOpen]);

  const handleCopy = async (text: string, field: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-background/95 backdrop-blur-sm" />

      {/* Modal content */}
      <div
        id="receipt-modal"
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
          <h2 className="text-2xl font-bold mb-2 bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
            Receipt
          </h2>
          <p className="text-sm text-muted-foreground">
            Your purchase is complete
          </p>
        </div>

        {/* Modal body */}
        <div className="p-6 space-y-6">
          {/* Order Details */}
          <div className="bg-background/50 rounded-lg p-4 border border-border/50">
            <h3 className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
              Order Details
            </h3>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Order ID</span>
                <span className="text-sm font-semibold">{orderId}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Game</span>
                <span className="text-sm font-semibold">{gameTitle}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Price</span>
                <span className="text-lg font-bold text-accent-primary">
                  ${price.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Account Credentials */}
          <div className="bg-accent-primary/5 border border-accent-primary/20 rounded-lg p-4">
            <h3 className="text-xs font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
              Account Credentials
            </h3>
            <div className="space-y-3">
              {/* Login Email */}
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">
                  Login Email
                </label>
                <div className="flex items-center gap-2 bg-background/50 rounded-lg p-3 border border-border/50">
                  <span className="flex-1 text-sm font-mono break-all">
                    {loginEmail}
                  </span>
                  <button
                    onClick={() => handleCopy(loginEmail, 'email')}
                    className="shrink-0 w-8 h-8 flex items-center justify-center rounded-md bg-background hover:bg-accent-primary/20 text-muted-foreground hover:text-accent-primary transition-all duration-200 hover:scale-110"
                    aria-label="Copy email"
                  >
                    {copiedField === 'email' ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="text-xs text-muted-foreground mb-1 block">
                  Password
                </label>
                <div className="flex items-center gap-2 bg-background/50 rounded-lg p-3 border border-border/50">
                  <span className="flex-1 text-sm font-mono break-all">
                    {password}
                  </span>
                  <button
                    onClick={() => handleCopy(password, 'password')}
                    className="shrink-0 w-8 h-8 flex items-center justify-center rounded-md bg-background hover:bg-accent-primary/20 text-muted-foreground hover:text-accent-primary transition-all duration-200 hover:scale-110"
                    aria-label="Copy password"
                  >
                    {copiedField === 'password' ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Important Notice */}
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
            <p className="text-xs text-center text-yellow-200/90">
              Please save these credentials securely. For security reasons, you won't be able to view them again.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
