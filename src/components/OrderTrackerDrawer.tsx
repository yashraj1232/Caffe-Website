import { useEffect } from 'react';
import { Check, Coffee, RotateCcw, X } from 'lucide-react';
import { formatCurrency } from '../data/menu';
import { CartItem, OrderStatus, PlacedOrder } from '../types/cafe';
import { DietaryMark } from './DietaryMark';

interface OrderTrackerDrawerProps {
  open: boolean;
  orders: PlacedOrder[];
  onClose: () => void;
  onAdvanceStatus: (orderId: string) => void;
  onReorder: (items: CartItem[]) => void;
}

const STEPS: { id: OrderStatus; label: string }[] = [
  { id: 'received', label: 'Order Received' },
  { id: 'brewing', label: 'Brewing & Baking' },
  { id: 'ready', label: 'Ready' },
];

export function OrderTrackerDrawer({
  open,
  orders,
  onClose,
  onAdvanceStatus,
  onReorder,
}: OrderTrackerDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Order status and history"
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1C19]/50 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-light-surface shadow-2xl flex flex-col animate-drawer-in border-l border-light-outline-variant/40"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-16 px-4 border-b border-light-outline-variant/50 flex items-center justify-between shrink-0">
          <h2 className="font-headline text-headline-sm text-light-primary">Your Orders</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close orders panel"
            className="w-10 h-10 rounded-full flex items-center justify-center text-light-primary hover:bg-light-surface-container-low cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4">
          {orders.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-16 gap-3">
              <div className="w-12 h-12 rounded-full bg-light-surface-container-low text-light-outline flex items-center justify-center">
                <Coffee className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="font-headline text-headline-sm text-light-primary">No orders yet</p>
              <p className="font-body text-body-sm text-light-on-surface-variant max-w-xs">
                Once you place an order from your bag, its progress and GST receipt appear here.
              </p>
            </div>
          ) : (
            orders.map((order) => {
              const stepIdx = STEPS.findIndex((s) => s.id === order.status);
              const dateLabel = new Date(order.createdAt).toLocaleTimeString('en-IN', {
                hour: 'numeric',
                minute: '2-digit',
              });

              return (
                <article
                  key={order.id}
                  className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 p-4 flex flex-col gap-4 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-mono text-body-sm text-light-secondary tabular-nums">
                        {order.id} · {dateLabel}
                      </p>
                      <h3 className="font-title text-title-md text-light-primary mt-0.5">
                        {order.fulfillment === 'pickup' ? 'Café Pickup' : 'Local Delivery'} —{' '}
                        {order.customerName}
                      </h3>
                      <p className="font-body text-[13px] text-light-on-surface-variant">
                        {order.pickupTime}
                        {order.customerPhone ? ` · ${order.customerPhone}` : ''}
                      </p>
                      {order.address && (
                        <p className="font-body text-[13px] text-light-on-surface-variant">
                          {order.address}
                          {order.pincode ? ` – ${order.pincode}` : ''}
                        </p>
                      )}
                      {order.paymentLabel && (
                        <p className="font-body text-[12px] text-light-secondary mt-0.5">
                          Paid via {order.paymentLabel}
                          {order.upiId ? ` (${order.upiId})` : ''}
                        </p>
                      )}
                    </div>
                    <span className="font-title text-title-md text-light-primary tabular-nums shrink-0">
                      {formatCurrency(order.total)}
                    </span>
                  </div>

                  {/* Progress Stepper */}
                  <div className="grid grid-cols-3 gap-2">
                    {STEPS.map((step, i) => {
                      const done = i <= stepIdx;
                      return (
                        <div key={step.id} className="flex flex-col gap-1.5">
                          <div
                            className={`h-1.5 rounded-full transition-colors ${
                              done ? 'bg-light-tertiary' : 'bg-light-surface-container-high'
                            }`}
                          />
                          <div className="flex items-center gap-1">
                            {done && (
                              <Check className="w-3 h-3 text-light-tertiary shrink-0" aria-hidden="true" />
                            )}
                            <span
                              className={`font-label text-[11px] leading-tight ${
                                done ? 'text-light-tertiary' : 'text-light-outline'
                              }`}
                            >
                              {step.id === 'ready' && order.fulfillment === 'delivery'
                                ? 'On the Way'
                                : step.label}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Item list */}
                  <ul className="border-t border-light-outline-variant/40 pt-3 flex flex-col gap-1.5">
                    {order.items.map((item) => (
                      <li
                        key={item.cartKey}
                        className="flex items-center justify-between gap-2 font-body text-body-sm text-light-on-surface-variant"
                      >
                        <div className="flex items-center gap-1.5 min-w-0">
                          <DietaryMark type={item.dietaryType ?? 'veg'} size="sm" />
                          <span className="truncate">
                            <span className="tabular-nums font-bold text-light-on-surface">
                              {item.quantity}×
                            </span>{' '}
                            {item.name}
                          </span>
                        </div>
                        <span className="tabular-nums shrink-0">
                          {formatCurrency(item.unitPrice * item.quantity)}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Tax breakdown */}
                  <div className="border-t border-light-outline-variant/30 pt-2 flex flex-wrap gap-x-3 gap-y-1 font-body text-[12px] text-light-on-surface-variant tabular-nums">
                    <span>Subtotal {formatCurrency(order.subtotal)}</span>
                    {order.gstAmount > 0 && <span>GST {formatCurrency(order.gstAmount)}</span>}
                    {order.deliveryFee > 0 && <span>Delivery {formatCurrency(order.deliveryFee)}</span>}
                    {order.tipAmount > 0 && <span>Tip {formatCurrency(order.tipAmount)}</span>}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    {order.status !== 'ready' ? (
                      <button
                        type="button"
                        onClick={() => onAdvanceStatus(order.id)}
                        className="px-3.5 py-2 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-md hover:opacity-90 transition-opacity cursor-pointer"
                      >
                        {order.status === 'received' ? 'Mark Brewing' : 'Mark Ready'}
                      </button>
                    ) : (
                      <span className="font-label text-label-md text-light-tertiary">
                        {order.fulfillment === 'pickup' ? 'Ready at counter' : 'Out for delivery'}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => onReorder(order.items)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-light-outline-variant text-light-primary font-label text-label-md hover:bg-light-surface-container-low transition-colors cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reorder</span>
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
