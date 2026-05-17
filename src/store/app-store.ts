import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Language } from '@/i18n';

export type Page = 'landing' | 'login' | 'register' | 'dashboard' | 'product-details' | 'orders' | 'profile' | 'cart' | 'checkout' | 'company-study' | 'comparison';

export interface CartItem {
  productId: string;
  productName: string;
  productNameAr: string;
  productImage: string;
  price: number;
  quantity: number;
  selectedColor: string;
  selectedSize: string;
  supplierId: string;
  supplierName: string;
  supplierNameAr: string;
  minOrder: number;
}

export interface CompareItem {
  productId: string;
  productName: string;
  productNameAr: string;
  productImage: string;
  price: number;
  material: string;
  materialAr: string;
  quality: string;
  qualityScore: number;
  priceScore: number;
  deliveryScore: number;
  minOrder: number;
  supplierId: string;
  supplierName: string;
  supplierNameAr: string;
  supplierRating: number;
  supplierDeliveryTime: string;
  targetGender: string;
}

interface AppState {
  // Navigation
  currentPage: Page;
  navigate: (page: Page) => void;

  // Auth
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    avatar?: string;
  } | null;
  token: string | null;
  setUser: (user: AppState['user']) => void;
  setToken: (token: string | null) => void;
  logout: () => void;

  // Language
  language: Language;
  setLanguage: (lang: Language) => void;

  // Theme
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;

  // Product Details
  selectedProductId: string | null;
  setSelectedProductId: (id: string | null) => void;

  // Company Study
  selectedCompanySlug: string | null;
  setSelectedCompanySlug: (slug: string | null) => void;

  // Comparison
  comparisonItems: CompareItem[];
  addToComparison: (item: CompareItem) => void;
  removeFromComparison: (productId: string) => void;
  clearComparison: () => void;
  isInComparison: (productId: string) => boolean;

  // Cart
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (productId: string, selectedColor: string, selectedSize: string) => void;
  updateCartQuantity: (productId: string, selectedColor: string, selectedSize: string, quantity: number) => void;
  clearCart: () => void;
  cartTotal: () => number;
  cartCount: () => number;

  // Orders
  orderRefreshKey: number;
  refreshOrders: () => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Navigation
      currentPage: 'landing',
      navigate: (page) => set({ currentPage: page }),

      // Auth
      user: null,
      token: null,
      setUser: (user) => set({ user }),
      setToken: (token) => set({ token }),
      logout: () => set({ user: null, token: null, currentPage: 'landing', cart: [] }),

      // Language
      language: 'ar',
      setLanguage: (language) => set({ language }),

      // Theme
      theme: 'light',
      setTheme: (theme) => set({ theme }),

      // Product Details
      selectedProductId: null,
      setSelectedProductId: (id) => set({ selectedProductId: id }),

      // Company Study
      selectedCompanySlug: null,
      setSelectedCompanySlug: (slug) => set({ selectedCompanySlug: slug }),

      // Comparison
      comparisonItems: [],
      addToComparison: (item) => {
        const current = get().comparisonItems;
        if (current.length >= 4) return; // Max 4 items
        if (current.find((c) => c.productId === item.productId)) return;
        set({ comparisonItems: [...current, item] });
      },
      removeFromComparison: (productId) => {
        set({ comparisonItems: get().comparisonItems.filter((c) => c.productId !== productId) });
      },
      clearComparison: () => set({ comparisonItems: [] }),
      isInComparison: (productId) => get().comparisonItems.some((c) => c.productId === productId),

      // Cart
      cart: [],
      addToCart: (item) => {
        const current = get().cart;
        const existing = current.find(
          (c) => c.productId === item.productId && c.selectedColor === item.selectedColor && c.selectedSize === item.selectedSize
        );
        if (existing) {
          set({
            cart: current.map((c) =>
              c.productId === item.productId && c.selectedColor === item.selectedColor && c.selectedSize === item.selectedSize
                ? { ...c, quantity: c.quantity + item.quantity }
                : c
            ),
          });
        } else {
          set({ cart: [...current, item] });
        }
      },
      removeFromCart: (productId, selectedColor, selectedSize) => {
        set({
          cart: get().cart.filter(
            (c) => !(c.productId === productId && c.selectedColor === selectedColor && c.selectedSize === selectedSize)
          ),
        });
      },
      updateCartQuantity: (productId, selectedColor, selectedSize, quantity) => {
        set({
          cart: get().cart.map((c) =>
            c.productId === productId && c.selectedColor === selectedColor && c.selectedSize === selectedSize
              ? { ...c, quantity }
              : c
          ),
        });
      },
      clearCart: () => set({ cart: [] }),
      cartTotal: () => get().cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      cartCount: () => get().cart.reduce((sum, item) => sum + item.quantity, 0),

      // Orders
      orderRefreshKey: 0,
      refreshOrders: () => set({ orderRefreshKey: get().orderRefreshKey + 1 }),
    }),
    {
      name: 'pricesmart-store',
      partialize: (state) => ({
        language: state.language,
        theme: state.theme,
        user: state.user,
        token: state.token,
        cart: state.cart,
        comparisonItems: state.comparisonItems,
      }),
    }
  )
);
