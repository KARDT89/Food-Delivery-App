export type Restaurant = {
  id: string;
  name: string;
  cuisine: string;
  rating: number;
  deliveryTime: string;
  minOrder: number;
  image: string;
  items: MenuItem[];
};

export type MenuItem = {
  id: string;
  name: string;
  price: number;
  description: string;
};

export type CartItem = MenuItem & { quantity: number; restaurantName: string };

// Navigation param types
export type AuthStackParamList = {
  Login: undefined;
};

export type OnboardingStackParamList = {
  Onboarding: undefined;
  MainApp: undefined;
};

export type HomeStackParamList = {
  Home: undefined;
  RestaurantDetail: { restaurantId: string; restaurantName?: string; minOrder?: number };
  Cart: undefined;
};

export type TabParamList = {
  HomeStack: undefined;
  Search: undefined;
  Orders: undefined;
  Profile: undefined;
};

export type DrawerParamList = {
  Tabs: undefined;
  MyOrders: undefined;
  Settings: undefined;
  Help: undefined;
};

export type RootStackParamList = {
  Onboarding: undefined;
  App: undefined;
};
