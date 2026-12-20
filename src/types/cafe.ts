export type MenuCategory = 'all' | 'espresso' | 'botanicals' | 'bakery' | 'plates';

export type DietaryType = 'veg' | 'non-veg';

export type DietaryLabel = 'Veg' | 'Non-Veg' | 'Vegan' | 'Gluten-Free';

export type AppPage = 'home' | 'menu' | 'story' | 'visit';

export type PaymentMethod = 'upi' | 'card' | 'netbanking' | 'cod';

export interface OptionChoice {
  id: string;
  label: string;
  priceDelta: number;
}

export interface CustomizationGroup {
  id: string;
  title: string;
  choices: OptionChoice[];
  defaultChoiceId: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  longDescription: string;
  price: number;
  category: Exclude<MenuCategory, 'all'>;
  categoryLabel: string;
  image: string;
  tastingNotes: string[];
  prepMinutes: number;
  dietaryType: DietaryType;
  dietary: DietaryLabel[];
  bestseller?: boolean;
  seasonal?: boolean;
  customizationGroups: CustomizationGroup[];
  calories: number;
}

export interface CartItem {
  cartKey: string;
  itemId: string;
  name: string;
  basePrice: number;
  unitPrice: number;
  quantity: number;
  image: string;
  dietaryType: DietaryType;
  selectedOptions: Record<string, string>;
  optionLabels: string[];
  note: string;
}

export type FulfillmentMethod = 'pickup' | 'delivery';

export type OrderStatus = 'received' | 'brewing' | 'ready';

export interface PlacedOrder {
  id: string;
  createdAt: string;
  customerName: string;
  customerPhone: string;
  fulfillment: FulfillmentMethod;
  address?: string;
  pincode?: string;
  pickupTime: string;
  paymentMethod: PaymentMethod;
  paymentLabel: string;
  upiId?: string;
  items: CartItem[];
  subtotal: number;
  gstAmount: number;
  deliveryFee: number;
  tipAmount: number;
  total: number;
  status: OrderStatus;
}
