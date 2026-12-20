import { CartItem, CustomizationGroup, MenuCategory, MenuItem, PaymentMethod } from '../types/cafe';

export const HERO_IMAGE = '/src/assets/images/hero_latte_art_1797772608717.jpg';
export const INTERIOR_IMAGE = '/src/assets/images/cafe_interior_1797772610082.jpg';
export const CORTADO_IMAGE = '/src/assets/images/coffee_cortado_1797772608781.jpg';
export const CROISSANT_IMAGE = '/src/assets/images/pastry_croissant_1797772608690.jpg';
export const MATCHA_IMAGE = '/src/assets/images/iced_matcha_latte_1797772610577.jpg';
export const TARTINE_IMAGE = '/src/assets/images/avocado_tartine_1797772609601.jpg';
export const CARDAMOM_BUN_IMAGE = '/src/assets/images/cardamom_bun_1797773489420.jpg';
export const POUR_OVER_IMAGE = '/src/assets/images/pour_over_coffee_1797773492305.jpg';
export const CHAMOMILE_TEA_IMAGE = '/src/assets/images/chamomile_pear_tea_1797773489682.jpg';
export const CHICKEN_CROISSANT_IMAGE = '/src/assets/images/smoked_chicken_croissant_1797773490504.jpg';

export const GST_RATE = 0.05; // 5% restaurant GST in India
export const DELIVERY_FEE_INR = 49;
export const FREE_DELIVERY_THRESHOLD = 999;

export const CAFE_INFO = {
  name: 'Brew & Bloom',
  tagline: 'A Little Moment of Coffee, A Lot of Happiness.',
  openBadge: 'Open Daily · 7:30 AM',
  address: '248 Indiranagar 12th Main',
  cityLine: 'Bengaluru, Karnataka 560038',
  hoursWeekday: 'Mon–Fri: 7:30 AM – 10:00 PM',
  hoursWeekend: 'Sat–Sun: 8:00 AM – 11:00 PM',
  hoursSummary: 'Mon–Fri: 7:30 AM – 10:00 PM · Sat–Sun: 8:00 AM – 11:00 PM',
  phone: '+91 98452 71048',
  email: 'hello@brewandbloom.in',
};

export const MENU_CATEGORIES: { id: MenuCategory; label: string }[] = [
  { id: 'all', label: 'All Items' },
  { id: 'espresso', label: 'Espresso & Coffee' },
  { id: 'botanicals', label: 'Matcha & Teas' },
  { id: 'bakery', label: 'Artisan Bakery' },
  { id: 'plates', label: 'Morning Plates' },
];

export const PAYMENT_METHODS: {
  id: PaymentMethod;
  label: string;
  subtitle: string;
}[] = [
  { id: 'upi', label: 'UPI', subtitle: 'GPay, PhonePe, Paytm, BHIM' },
  { id: 'card', label: 'Card', subtitle: 'Visa, Mastercard, RuPay' },
  { id: 'netbanking', label: 'Net Banking', subtitle: 'HDFC, ICICI, SBI, Axis' },
  { id: 'cod', label: 'Pay at Counter / COD', subtitle: 'Cash or UPI on pickup & delivery' },
];

const DRINK_SIZE_GROUP: CustomizationGroup = {
  id: 'size',
  title: 'Cup Size',
  defaultChoiceId: 'regular',
  choices: [
    { id: 'regular', label: 'Regular (240 ml)', priceDelta: 0 },
    { id: 'large', label: 'Large (350 ml)', priceDelta: 50 },
  ],
};

const MILK_GROUP: CustomizationGroup = {
  id: 'milk',
  title: 'Milk Choice',
  defaultChoiceId: 'oat',
  choices: [
    { id: 'oat', label: 'Barista Oat Milk', priceDelta: 0 },
    { id: 'a2', label: 'A2 Whole Milk', priceDelta: 0 },
    { id: 'almond', label: 'Roasted Almond Milk', priceDelta: 45 },
  ],
};

const SWEETNESS_GROUP: CustomizationGroup = {
  id: 'sweetness',
  title: 'Sweetness',
  defaultChoiceId: 'standard',
  choices: [
    { id: 'unsweetened', label: 'Unsweetened', priceDelta: 0 },
    { id: 'jaggery', label: 'Organic Jaggery (Light)', priceDelta: 15 },
    { id: 'standard', label: 'House Balance', priceDelta: 0 },
  ],
};

const ESPRESSO_BOOST_GROUP: CustomizationGroup = {
  id: 'shot',
  title: 'Espresso Strength',
  defaultChoiceId: 'double',
  choices: [
    { id: 'double', label: 'Double Ristretto', priceDelta: 0 },
    { id: 'extra', label: 'Add Extra Shot', priceDelta: 65 },
  ],
};

const PASTRY_WARM_GROUP: CustomizationGroup = {
  id: 'preparation',
  title: 'Preparation',
  defaultChoiceId: 'warmed',
  choices: [
    { id: 'warmed', label: 'Oven Warmed', priceDelta: 0 },
    { id: 'room', label: 'Room Temperature', priceDelta: 0 },
  ],
};

const PLATE_ADDON_GROUP: CustomizationGroup = {
  id: 'addon',
  title: 'Plate Finish',
  defaultChoiceId: 'classic',
  choices: [
    { id: 'classic', label: 'Classic Finish', priceDelta: 0 },
    { id: 'chili', label: 'Chili Honey Drizzle', priceDelta: 40 },
    { id: 'avocado', label: 'Extra Whipped Ricotta', priceDelta: 65 },
  ],
};

const CHICKEN_ADDON_GROUP: CustomizationGroup = {
  id: 'addon',
  title: 'Sandwich Finish',
  defaultChoiceId: 'classic',
  choices: [
    { id: 'classic', label: 'Classic Melt', priceDelta: 0 },
    { id: 'cheddar', label: 'Double Aged Cheddar', priceDelta: 55 },
    { id: 'jalapeno', label: 'Jalapeño Herb Jam', priceDelta: 40 },
  ],
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'caramel-oat-cortado',
    name: 'Caramel Oat Cortado',
    description: 'Chikmagalur single-origin espresso, oat milk & sea salt caramel.',
    longDescription:
      'A velvety double ristretto of washed Arabica from Chikmagalur poured over silky steamed oat milk, finished with house-simmered sea salt caramel and flaky salt.',
    price: 285,
    category: 'espresso',
    categoryLabel: 'Espresso & Coffee',
    image: CORTADO_IMAGE,
    tastingNotes: ['Brown Butter', 'Salted Caramel', 'Roasted Hazelnut'],
    prepMinutes: 4,
    dietaryType: 'veg',
    dietary: ['Veg', 'Vegan'],
    bestseller: true,
    calories: 140,
    customizationGroups: [DRINK_SIZE_GROUP, MILK_GROUP, ESPRESSO_BOOST_GROUP, SWEETNESS_GROUP],
  },
  {
    id: 'pistachio-croissant',
    name: 'Pistachio Croissant',
    description: 'Twice-baked French butter pastry filled with roasted pistachio cream.',
    longDescription:
      'Slow-fermented French butter dough laminated for 72 hours, filled with orange-blossom pistachio frangipane, twice-baked to a crisp golden crust, and dusted with crushed pistachios.',
    price: 320,
    category: 'bakery',
    categoryLabel: 'Artisan Bakery',
    image: CROISSANT_IMAGE,
    tastingNotes: ['Roasted Pistachio', 'Cultured Butter', 'Orange Blossom'],
    prepMinutes: 2,
    dietaryType: 'veg',
    dietary: ['Veg'],
    bestseller: true,
    calories: 390,
    customizationGroups: [PASTRY_WARM_GROUP],
  },
  {
    id: 'smoked-chicken-croissant',
    name: 'Smoked Chicken Croissant',
    description: 'Herb-smoked chicken, aged cheddar, arugula & mustard aioli.',
    longDescription:
      'Our flaky seeded butter croissant sliced and filled with slow-smoked herb chicken breast, melted aged cheddar, crisp rocket leaves, and stone-ground mustard aioli.',
    price: 420,
    category: 'plates',
    categoryLabel: 'Morning Plates',
    image: CHICKEN_CROISSANT_IMAGE,
    tastingNotes: ['Smoked Herb', 'Aged Cheddar', 'Sharp Mustard'],
    prepMinutes: 7,
    dietaryType: 'non-veg',
    dietary: ['Non-Veg'],
    bestseller: true,
    calories: 495,
    customizationGroups: [PASTRY_WARM_GROUP, CHICKEN_ADDON_GROUP],
  },
  {
    id: 'iced-matcha-oat-latte',
    name: 'Ceremonial Matcha Latte',
    description: 'Stone-ground Uji matcha hand-whisked over chilled oat milk.',
    longDescription:
      'First-harvest Uji ceremonial matcha whisked to order, poured over crystal ice and creamy barista oat milk with optional light wildflower sweetness.',
    price: 360,
    category: 'botanicals',
    categoryLabel: 'Matcha & Teas',
    image: MATCHA_IMAGE,
    tastingNotes: ['Sweet Umami', 'Green Tea', 'White Chocolate'],
    prepMinutes: 4,
    dietaryType: 'veg',
    dietary: ['Veg', 'Vegan', 'Gluten-Free'],
    seasonal: true,
    calories: 120,
    customizationGroups: [DRINK_SIZE_GROUP, MILK_GROUP, SWEETNESS_GROUP],
  },
  {
    id: 'sourdough-avocado-tartine',
    name: 'Avocado Ricotta Tartine',
    description: 'Country sourdough, lemon-zest ricotta & toasted sesame.',
    longDescription:
      'Thick-cut hearth-baked sourdough layered with smashed Hass avocado, airy lemon ricotta, garden microgreens, cold-pressed olive oil, and toasted black-and-white sesame.',
    price: 460,
    category: 'plates',
    categoryLabel: 'Morning Plates',
    image: TARTINE_IMAGE,
    tastingNotes: ['Bright Citrus', 'Nutty Sourdough', 'Sea Salt'],
    prepMinutes: 8,
    dietaryType: 'veg',
    dietary: ['Veg'],
    bestseller: true,
    calories: 440,
    customizationGroups: [PLATE_ADDON_GROUP],
  },
  {
    id: 'honey-rosetta-latte',
    name: 'Wildflower Honey Latte',
    description: 'Balanced estate espresso, textured milk & Coorg forest honey.',
    longDescription:
      'Our flagship morning pour crafted with medium-roast Coorg espresso, velvety microfoam poured into a rosetta, and golden wildflower honey with natural vanilla bean.',
    price: 310,
    category: 'espresso',
    categoryLabel: 'Espresso & Coffee',
    image: HERO_IMAGE,
    tastingNotes: ['Forest Honey', 'Dark Cocoa', 'Sweet Cream'],
    prepMinutes: 4,
    dietaryType: 'veg',
    dietary: ['Veg'],
    seasonal: true,
    calories: 180,
    customizationGroups: [DRINK_SIZE_GROUP, MILK_GROUP, ESPRESSO_BOOST_GROUP, SWEETNESS_GROUP],
  },
  {
    id: 'cardamom-morning-bun',
    name: 'Cardamom Morning Bun',
    description: 'Crisp laminated swirl dusted with Malabar green cardamom sugar.',
    longDescription:
      'Croissant dough rolled with freshly cracked Malabar green cardamom pods, dark jaggery sugar, and grated lemon zest, baked in rings for caramelized edges.',
    price: 240,
    category: 'bakery',
    categoryLabel: 'Artisan Bakery',
    image: CARDAMOM_BUN_IMAGE,
    tastingNotes: ['Green Cardamom', 'Jaggery Caramel', 'Candied Citrus'],
    prepMinutes: 2,
    dietaryType: 'veg',
    dietary: ['Veg'],
    calories: 340,
    customizationGroups: [PASTRY_WARM_GROUP],
  },
  {
    id: 'single-origin-pour-over',
    name: 'Chikmagalur Pour Over',
    description: 'Hand-poured Bababudangiri estate light roast served in a carafe.',
    longDescription:
      'Micro-lot washed Arabica from high-elevation Bababudangiri estates, brewed slowly on a fluted ceramic V60 dripper for tea-like clarity and bright citrus notes.',
    price: 290,
    category: 'espresso',
    categoryLabel: 'Espresso & Coffee',
    image: POUR_OVER_IMAGE,
    tastingNotes: ['Blackcurrant', 'Sweet Lime', 'Hibiscus'],
    prepMinutes: 6,
    dietaryType: 'veg',
    dietary: ['Veg', 'Vegan', 'Gluten-Free'],
    calories: 5,
    customizationGroups: [
      {
        id: 'temp',
        title: 'Serving Style',
        defaultChoiceId: 'hot',
        choices: [
          { id: 'hot', label: 'Hot Glass Carafe', priceDelta: 0 },
          { id: 'flash', label: 'Flash-Chilled over Ice', priceDelta: 30 },
        ],
      },
    ],
  },
  {
    id: 'chamomile-pear-infusion',
    name: 'Chamomile Pear Tea',
    description: 'Whole chamomile blossoms steeped with poached pear & thyme.',
    longDescription:
      'A soothing caffeine-free botanical infusion steeped with whole chamomile flowers, orchard pear slices, and fresh garden lemon thyme.',
    price: 250,
    category: 'botanicals',
    categoryLabel: 'Matcha & Teas',
    image: CHAMOMILE_TEA_IMAGE,
    tastingNotes: ['Poached Pear', 'Lemon Thyme', 'Honeyed Floral'],
    prepMinutes: 5,
    dietaryType: 'veg',
    dietary: ['Veg', 'Vegan', 'Gluten-Free'],
    calories: 25,
    customizationGroups: [SWEETNESS_GROUP],
  },
];

export const INITIAL_CART: CartItem[] = [
  {
    cartKey: 'caramel-oat-cortado::size=regular|milk=oat|shot=double|sweetness=standard::',
    itemId: 'caramel-oat-cortado',
    name: 'Caramel Oat Cortado',
    basePrice: 285,
    unitPrice: 285,
    quantity: 1,
    image: CORTADO_IMAGE,
    dietaryType: 'veg',
    selectedOptions: { size: 'regular', milk: 'oat', shot: 'double', sweetness: 'standard' },
    optionLabels: ['Regular (240 ml)', 'Barista Oat Milk', 'Double Ristretto', 'House Balance'],
    note: '',
  },
  {
    cartKey: 'pistachio-croissant::preparation=warmed::',
    itemId: 'pistachio-croissant',
    name: 'Pistachio Croissant',
    basePrice: 320,
    unitPrice: 320,
    quantity: 1,
    image: CROISSANT_IMAGE,
    dietaryType: 'veg',
    selectedOptions: { preparation: 'warmed' },
    optionLabels: ['Oven Warmed'],
    note: '',
  },
];

const inrNumberFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

export function formatCurrency(value: number): string {
  return `\u20B9${inrNumberFormatter.format(Math.round(value))}`;
}

export function isValidIndianPhone(raw: string): boolean {
  const cleaned = raw.replace(/[\s\-()]/g, '');
  return /^(?:\+91|91|0)?[6-9]\d{9}$/.test(cleaned);
}

export function isValidIndianPincode(raw: string): boolean {
  return /^[1-9]\d{5}$/.test(raw.trim());
}

export function isValidUpiId(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true; // optional if user prefers app intent
  return /^[a-zA-Z0-9.\-_]{2,}@[a-zA-Z]{2,}$/.test(trimmed);
}
