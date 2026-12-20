import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Banknote,
  Building2,
  CreditCard,
  Minus,
  Plus,
  ShoppingBag,
  Smartphone,
  Trash2,
  X,
} from 'lucide-react';
import {
  CAFE_INFO,
  DELIVERY_FEE_INR,
  formatCurrency,
  FREE_DELIVERY_THRESHOLD,
  GST_RATE,
  isValidIndianPhone,
  isValidIndianPincode,
  isValidUpiId,
  PAYMENT_METHODS,
} from '../data/menu';
import {
  CartItem,
  FulfillmentMethod,
  MenuItem,
  PaymentMethod,
  PlacedOrder,
} from '../types/cafe';
import { CafeImage } from './CafeImage';
import { DietaryMark } from './DietaryMark';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  suggestedItems: MenuItem[];
  onClose: () => void;
  onUpdateQty: (cartKey: string, delta: number) => void;
  onRemoveItem: (cartKey: string) => void;
  onQuickAdd: (item: MenuItem) => void;
  onClearCart: () => void;
  onPlaceOrder: (order: PlacedOrder) => void;
  onBrowseMenu: () => void;
}

const TIP_OPTIONS_INR = [0, 20, 40, 60];
const PICKUP_SLOTS = ['ASAP (15–20 min)', 'In 30 minutes', 'In 1 hour'];

const PAYMENT_ICONS: Record<PaymentMethod, typeof Smartphone> = {
  upi: Smartphone,
  card: CreditCard,
  netbanking: Building2,
  cod: Banknote,
};

export function CartDrawer({
  open,
  items,
  suggestedItems,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onQuickAdd,
  onClearCart,
  onPlaceOrder,
  onBrowseMenu,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout'>('bag');
  const [fulfillment, setFulfillment] = useState<FulfillmentMethod>('pickup');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pincode, setPincode] = useState('');
  const [pickupTime, setPickupTime] = useState(PICKUP_SLOTS[0]);
  const [tipAmount, setTipAmount] = useState(20);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [upiId, setUpiId] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!open) {
      setStep('bag');
      setFormError('');
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const gstAmount = Math.round(subtotal * GST_RATE);
  const qualifiesFreeDelivery = subtotal >= FREE_DELIVERY_THRESHOLD;
  const deliveryFee =
    fulfillment === 'delivery' && items.length > 0 && !qualifiesFreeDelivery
      ? DELIVERY_FEE_INR
      : 0;
  const amountForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD - subtotal);
  const total = subtotal + gstAmount + deliveryFee + tipAmount;
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || customerName.trim().length < 2) {
      setFormError('Please enter your full name for the order.');
      return;
    }
    if (!isValidIndianPhone(customerPhone)) {
      setFormError('Enter a valid 10-digit Indian mobile number (starting with 6–9).');
      return;
    }
    if (fulfillment === 'delivery') {
      if (!address.trim() || address.trim().length < 6) {
        setFormError('Please enter your full delivery street address.');
        return;
      }
      if (!isValidIndianPincode(pincode)) {
        setFormError('Enter a valid 6-digit Indian PIN code (e.g. 560038).');
        return;
      }
    }
    if (paymentMethod === 'upi' && !isValidUpiId(upiId)) {
      setFormError('Enter a valid UPI ID (e.g. name@okaxis) or leave blank to pay via app.');
      return;
    }

    setFormError('');
    const orderNumber = Math.floor(1000 + Math.random() * 9000);
    const chosenPayment =
      PAYMENT_METHODS.find((m) => m.id === paymentMethod) ?? PAYMENT_METHODS[0];
    const cleanPhone = customerPhone.replace(/[\s\-()]/g, '').slice(-10);

    const newOrder: PlacedOrder = {
      id: `BB-${orderNumber}`,
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      customerPhone: `+91 ${cleanPhone.slice(0, 5)} ${cleanPhone.slice(5)}`,
      fulfillment,
      address: fulfillment === 'delivery' ? address.trim() : undefined,
      pincode: fulfillment === 'delivery' ? pincode.trim() : undefined,
      pickupTime,
      paymentMethod,
      paymentLabel: chosenPayment.label,
      upiId: paymentMethod === 'upi' && upiId.trim() ? upiId.trim() : undefined,
      items: items.map((item) => ({ ...item })),
      subtotal,
      gstAmount,
      deliveryFee,
      tipAmount,
      total,
      status: 'received',
    };
    onPlaceOrder(newOrder);
    setCustomerName('');
    setCustomerPhone('');
    setAddress('');
    setPincode('');
    setUpiId('');
    setStep('bag');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1C19]/50 backdrop-blur-[2px] animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md h-full bg-light-surface shadow-2xl flex flex-col animate-drawer-in border-l border-light-outline-variant/40"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="h-16 px-4 border-b border-light-outline-variant/50 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => {
                  setStep('bag');
                  setFormError('');
                }}
                aria-label="Back to bag"
                className="w-10 h-10 -ml-1 rounded-full flex items-center justify-center text-light-primary hover:bg-light-surface-container-low cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" aria-hidden="true" />
              </button>
            )}
            <h2 className="font-headline text-headline-sm text-light-primary">
              {step === 'bag' ? `Your Bag (${totalCount})` : 'Checkout'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close bag"
            className="w-10 h-10 rounded-full flex items-center justify-center text-light-primary hover:bg-light-surface-container-low cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Empty State */}
        {items.length === 0 ? (
          <div className="flex-1 overflow-y-auto px-5 py-8 flex flex-col items-center justify-center text-center gap-4">
            <div className="w-14 h-14 rounded-full bg-light-surface-container-low text-light-outline flex items-center justify-center">
              <ShoppingBag className="w-6 h-6" strokeWidth={1.6} aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-headline text-headline-sm text-light-primary">Your bag is empty</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant max-w-xs mt-1">
                Explore our Chikmagalur espresso bar, laminated pastries, and seasonal plates.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBrowseMenu();
              }}
              className="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg cursor-pointer hover:bg-light-primary-container transition-colors"
            >
              Explore Menu
            </button>

            {suggestedItems.length > 0 && (
              <div className="w-full pt-5 mt-2 border-t border-light-outline-variant/50 text-left flex flex-col gap-2.5">
                <p className="font-label text-label-md text-light-secondary">Popular right now</p>
                {suggestedItems.slice(0, 2).map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 p-2.5 flex items-center gap-3"
                  >
                    <CafeImage
                      src={item.image}
                      alt={item.name}
                      category={item.category}
                      className="w-12 h-12 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <DietaryMark type={item.dietaryType} size="sm" />
                        <p className="font-title text-body-sm font-bold text-light-primary truncate">
                          {item.name}
                        </p>
                      </div>
                      <p className="font-body text-[12px] text-light-on-surface-variant tabular-nums">
                        {formatCurrency(item.price)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onQuickAdd(item)}
                      className="px-3 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-md cursor-pointer hover:bg-light-primary-container shrink-0"
                    >
                      + Add
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : step === 'bag' ? (
          <>
            <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
              {items.map((item) => (
                <article
                  key={item.cartKey}
                  className="rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/50 p-3 flex gap-3 shadow-sm"
                >
                  <CafeImage
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-lg object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <DietaryMark type={item.dietaryType ?? 'veg'} size="sm" />
                          <h3 className="font-title text-title-md text-light-on-surface truncate">
                            {item.name}
                          </h3>
                        </div>
                        <span className="font-title text-title-md text-light-primary tabular-nums shrink-0">
                          {formatCurrency(item.unitPrice * item.quantity)}
                        </span>
                      </div>
                      {item.optionLabels.length > 0 && (
                        <p className="font-body text-[13px] text-light-on-surface-variant leading-snug mt-0.5">
                          {item.optionLabels.join(' · ')}
                        </p>
                      )}
                      {item.note && (
                        <p className="font-body text-[12px] text-light-secondary mt-0.5 italic">
                          “{item.note}”
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-full border border-light-outline-variant/80 bg-light-surface-container-low h-8 px-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-light-primary hover:bg-light-surface-container cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-6 text-center font-label text-label-md tabular-nums text-light-primary">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.cartKey, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-light-primary hover:bg-light-surface-container cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        aria-label={`Remove ${item.name} from bag`}
                        className="p-2 rounded-full text-light-outline hover:text-light-error hover:bg-light-error-container/40 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}

              <div className="pt-1 flex justify-end">
                <button
                  type="button"
                  onClick={onClearCart}
                  className="font-label text-label-md text-light-on-surface-variant hover:text-light-error transition-colors cursor-pointer py-1"
                >
                  Clear bag
                </button>
              </div>
            </div>

            {/* Sticky Cart Summary inside Drawer */}
            <div className="p-4 border-t border-light-outline-variant/50 bg-light-surface-container-low/70 flex flex-col gap-2.5 shrink-0">
              <div className="flex items-center justify-between text-body-sm text-light-on-surface-variant">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-body-sm text-light-on-surface-variant">
                <span>GST (5%)</span>
                <span className="tabular-nums">{formatCurrency(gstAmount)}</span>
              </div>
              <div className="flex items-center justify-between font-title text-title-md text-light-primary pt-1.5 border-t border-light-outline-variant/50">
                <span>Estimated Total</span>
                <span className="tabular-nums">{formatCurrency(subtotal + gstAmount)}</span>
              </div>
              <p className="font-body text-[12px] text-light-on-surface-variant">
                Pickup free at {CAFE_INFO.address} · Free delivery above{' '}
                {formatCurrency(FREE_DELIVERY_THRESHOLD)}.
              </p>
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full h-12 mt-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-[0.99] transition-all cursor-pointer tabular-nums"
              >
                Proceed to Checkout · {formatCurrency(subtotal + gstAmount)}
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={handleCheckoutSubmit} className="flex-1 flex flex-col overflow-hidden" noValidate>
            <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-5">
              {/* Fulfillment Toggle */}
              <div className="grid grid-cols-2 gap-1 p-1 rounded-full bg-light-surface-container">
                <button
                  type="button"
                  onClick={() => setFulfillment('pickup')}
                  className={`py-2.5 rounded-full font-label text-label-md transition-colors cursor-pointer ${
                    fulfillment === 'pickup'
                      ? 'bg-light-surface-container-lowest text-light-primary shadow-sm'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  Café Pickup (Free)
                </button>
                <button
                  type="button"
                  onClick={() => setFulfillment('delivery')}
                  className={`py-2.5 rounded-full font-label text-label-md transition-colors cursor-pointer ${
                    fulfillment === 'delivery'
                      ? 'bg-light-surface-container-lowest text-light-primary shadow-sm'
                      : 'text-light-on-surface-variant hover:text-light-primary'
                  }`}
                >
                  Delivery ({qualifiesFreeDelivery ? 'Free' : formatCurrency(DELIVERY_FEE_INR)})
                </button>
              </div>

              {fulfillment === 'delivery' && amountForFreeDelivery > 0 && (
                <p className="font-body text-[13px] text-light-secondary bg-light-secondary-container/50 rounded-xl px-3.5 py-2">
                  Add <span className="font-bold tabular-nums">{formatCurrency(amountForFreeDelivery)}</span> more to unlock free local delivery.
                </p>
              )}

              {/* Ready Time */}
              <fieldset className="flex flex-col gap-2">
                <legend className="font-title text-title-md text-light-primary mb-1">
                  {fulfillment === 'pickup' ? 'Pickup Window' : 'Delivery Window'}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {PICKUP_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setPickupTime(slot)}
                      className={`px-3.5 py-2 rounded-full font-label text-label-md border transition-colors cursor-pointer ${
                        pickupTime === slot
                          ? 'bg-light-primary text-light-on-primary border-light-primary'
                          : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant/70 hover:bg-light-surface-container-low'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Contact Details */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <label htmlFor="order-name" className="font-label text-label-md text-light-primary">
                    Full Name
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Ananya Sharma"
                    className="h-11 px-3.5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/75 font-body text-body-sm text-light-on-surface focus:outline-none focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
                  />
                </div>

                <div className="flex flex-col gap-1">
                  <label htmlFor="order-phone" className="font-label text-label-md text-light-primary">
                    Mobile Number (India)
                  </label>
                  <div className="flex items-center h-11 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/75 focus-within:border-light-secondary focus-within:ring-2 focus-within:ring-light-secondary/20 overflow-hidden">
                    <span className="px-3 h-full flex items-center bg-light-surface-container-low border-r border-light-outline-variant/60 font-mono text-body-sm text-light-primary shrink-0">
                      +91
                    </span>
                    <input
                      id="order-phone"
                      type="tel"
                      inputMode="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="98452 71048"
                      maxLength={14}
                      className="flex-1 h-full px-3 bg-transparent font-body text-body-sm text-light-on-surface tabular-nums focus:outline-none"
                    />
                  </div>
                </div>

                {fulfillment === 'delivery' && (
                  <>
                    <div className="flex flex-col gap-1">
                      <label htmlFor="order-address" className="font-label text-label-md text-light-primary">
                        Delivery Address
                      </label>
                      <input
                        id="order-address"
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Flat 4B, Magnolia Residency, 100 Feet Rd"
                        className="h-11 px-3.5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/75 font-body text-body-sm text-light-on-surface focus:outline-none focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
                      />
                    </div>

                    <div className="flex flex-col gap-1">
                      <label htmlFor="order-pincode" className="font-label text-label-md text-light-primary">
                        PIN Code
                      </label>
                      <input
                        id="order-pincode"
                        type="text"
                        inputMode="numeric"
                        required
                        maxLength={6}
                        value={pincode}
                        onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                        placeholder="560038"
                        className="h-11 px-3.5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/75 font-mono text-body-sm text-light-on-surface tabular-nums focus:outline-none focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
                      />
                    </div>
                  </>
                )}
              </div>

              {/* Indian Payment Methods */}
              <fieldset className="flex flex-col gap-2">
                <legend className="font-title text-title-md text-light-primary mb-1">
                  Payment Method
                </legend>
                <div className="grid grid-cols-1 gap-2">
                  {PAYMENT_METHODS.map((method) => {
                    const Icon = PAYMENT_ICONS[method.id];
                    const active = paymentMethod === method.id;
                    return (
                      <label
                        key={method.id}
                        className={`flex items-center gap-3 px-3.5 py-3 rounded-xl border transition-colors cursor-pointer ${
                          active
                            ? 'border-light-primary bg-light-surface-container-low'
                            : 'border-light-outline-variant/65 bg-light-surface-container-lowest hover:bg-light-surface-container-low/60'
                        }`}
                      >
                        <input
                          type="radio"
                          name="payment-method"
                          checked={active}
                          onChange={() => setPaymentMethod(method.id)}
                          className="w-4 h-4 accent-[#321716] shrink-0"
                        />
                        <Icon className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
                        <div className="min-w-0">
                          <p className="font-title text-body-sm font-bold text-light-primary">
                            {method.label}
                          </p>
                          <p className="font-body text-[12px] text-light-on-surface-variant">
                            {method.subtitle}
                          </p>
                        </div>
                      </label>
                    );
                  })}
                </div>

                {paymentMethod === 'upi' && (
                  <div className="mt-1.5 flex flex-col gap-1">
                    <label htmlFor="upi-id" className="font-body text-[13px] text-light-on-surface-variant">
                      UPI ID (optional)
                    </label>
                    <input
                      id="upi-id"
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="ananya@okaxis"
                      className="h-10 px-3.5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/75 font-mono text-body-sm text-light-on-surface focus:outline-none focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/20"
                    />
                  </div>
                )}
              </fieldset>

              {/* Barista Tip */}
              <fieldset className="flex flex-col gap-2">
                <legend className="font-title text-title-md text-light-primary mb-1">
                  Barista Tip (Optional)
                </legend>
                <div className="grid grid-cols-4 gap-2">
                  {TIP_OPTIONS_INR.map((amount) => {
                    const active = tipAmount === amount;
                    return (
                      <button
                        key={amount}
                        type="button"
                        onClick={() => setTipAmount(amount)}
                        className={`h-10 rounded-full font-label text-label-md tabular-nums border transition-colors cursor-pointer ${
                          active
                            ? 'bg-light-secondary-container border-light-secondary text-light-on-secondary-container'
                            : 'bg-light-surface-container-lowest border-light-outline-variant/70 text-light-on-surface-variant hover:bg-light-surface-container-low'
                        }`}
                      >
                        {amount === 0 ? 'None' : formatCurrency(amount)}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Bill Summary */}
              <div className="rounded-xl bg-light-surface-container-low p-4 flex flex-col gap-2 font-body text-body-sm">
                <div className="flex justify-between text-light-on-surface-variant">
                  <span>Item subtotal ({totalCount})</span>
                  <span className="tabular-nums">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between text-light-on-surface-variant">
                  <span>GST (5%)</span>
                  <span className="tabular-nums">{formatCurrency(gstAmount)}</span>
                </div>
                {fulfillment === 'delivery' && (
                  <div className="flex justify-between text-light-on-surface-variant">
                    <span>Local delivery</span>
                    <span className="tabular-nums">
                      {deliveryFee === 0 ? 'Free' : formatCurrency(deliveryFee)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-light-on-surface-variant">
                  <span>Barista tip</span>
                  <span className="tabular-nums">{formatCurrency(tipAmount)}</span>
                </div>
                <div className="pt-2 mt-1 border-t border-light-outline-variant/60 flex justify-between font-title text-title-md text-light-primary">
                  <span>To Pay</span>
                  <span className="tabular-nums">{formatCurrency(total)}</span>
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="font-body text-body-sm text-light-error bg-light-error-container/40 px-3.5 py-2.5 rounded-xl"
                >
                  {formError}
                </p>
              )}
            </div>

            <div className="p-4 border-t border-light-outline-variant/50 bg-light-surface shrink-0">
              <button
                type="submit"
                className="w-full h-12 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container active:scale-[0.99] transition-all cursor-pointer tabular-nums"
              >
                Place Order · {formatCurrency(total)}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
