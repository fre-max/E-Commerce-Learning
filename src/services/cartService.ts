import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartItem, Product, PromoCode, CartTotals } from '../types/cart';

const CART_STORAGE_KEY = '@ECommerceLearning:cart';
const PROMO_CODE_STORAGE_KEY = '@ECommerceLearning:promoCode';

// Define available promo codes
const AVAILABLE_PROMO_CODES: PromoCode[] = [
  { code: 'SOLDE20', discountPercentage: 20, minOrderValue: 50 },
  { code: 'FREESHIP', discountPercentage: 0, minOrderValue: 100 }, // Example for free shipping logic
  { code: 'SAVE10', discountPercentage: 10 }
];

class CartService {
  private cartItems: CartItem[] = [];
  private appliedPromoCode: PromoCode | null = null;

  constructor() {
    this._loadCart();
  }

  private async _saveCart() {
    try {
      await AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify(this.cartItems));
      await AsyncStorage.setItem(PROMO_CODE_STORAGE_KEY, JSON.stringify(this.appliedPromoCode));
    } catch (error) {
      console.error('Failed to save cart to storage', error);
    }
  }

  private async _loadCart() {
    try {
      const storedCart = await AsyncStorage.getItem(CART_STORAGE_KEY);
      if (storedCart) {
        this.cartItems = JSON.parse(storedCart);
      }
      const storedPromoCode = await AsyncStorage.getItem(PROMO_CODE_STORAGE_KEY);
      if (storedPromoCode) {
        this.appliedPromoCode = JSON.parse(storedPromoCode);
      }
    } catch (error) {
      console.error('Failed to load cart from storage', error);
      this.cartItems = [];
      this.appliedPromoCode = null;
    }
  }

  public getCartItems(): CartItem[] {
    return [...this.cartItems]; // Return a copy to prevent direct modification
  }

  public getAppliedPromoCode(): PromoCode | null {
    return this.appliedPromoCode;
  }

  public async addItem(product: Product, quantity: number = 1): Promise<void> {
    const existingItemIndex = this.cartItems.findIndex(item => item.product.id === product.id);

    if (existingItemIndex > -1) {
      this.cartItems[existingItemIndex].quantity += quantity;
    } else {
      this.cartItems.push({ product, quantity });
    }
    await this._saveCart();
  }

  public async removeItem(productId: string): Promise<void> {
    this.cartItems = this.cartItems.filter(item => item.product.id !== productId);
    await this._saveCart();
  }

  public async updateItemQuantity(productId: string, quantity: number): Promise<void> {
    const itemIndex = this.cartItems.findIndex(item => item.product.id === productId);

    if (itemIndex > -1) {
      if (quantity <= 0) {
        this.cartItems = this.cartItems.filter(item => item.product.id !== productId);
      } else {
        this.cartItems[itemIndex].quantity = quantity;
      }
      await this._saveCart();
    }
  }

  public async applyPromoCode(code: string): Promise<boolean> {
    const promo = AVAILABLE_PROMO_CODES.find(p => p.code === code.toUpperCase());
    if (promo) {
      const subtotal = this.calculateSubtotal(this.cartItems);
      if (promo.minOrderValue && subtotal < promo.minOrderValue) {
        console.warn(`Promo code ${code} requires a minimum order value of ${promo.minOrderValue}€.`);
        this.appliedPromoCode = null; // Ensure it's not applied if conditions aren't met
        await this._saveCart();
        return false;
      }
      this.appliedPromoCode = promo;
      await this._saveCart();
      return true;
    }
    this.appliedPromoCode = null;
    await this._saveCart();
    return false;
  }

  public async removePromoCode(): Promise<void> {
    this.appliedPromoCode = null;
    await this._saveCart();
  }

  public calculateSubtotal(items: CartItem[]): number {
    return items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  }

  public calculateDiscount(subtotal: number, promoCode: PromoCode | null): number {
    if (!promoCode) {
      return 0;
    }
    // Specific logic for 'FREESHIP' if it's meant for shipping, otherwise it's a percentage discount
    if (promoCode.code === 'FREESHIP') {
      // This promo code might be handled in calculateShipping instead of here
      return 0; // No direct price discount from FREESHIP here
    }
    return (subtotal * promoCode.discountPercentage) / 100;
  }

  public calculateShipping(subtotal: number, promoCode: PromoCode | null): number {
    const FREE_SHIPPING_THRESHOLD = 100; // Example: Free shipping over 100€
    const BASE_SHIPPING_COST = 7.99;

    if (promoCode?.code === 'FREESHIP' || subtotal >= FREE_SHIPPING_THRESHOLD) {
      return 0;
    }
    return BASE_SHIPPING_COST;
  }

  public calculateTax(subtotal: number, discount: number): number {
    const TAX_RATE = 0.20; // 20% TVA
    return (subtotal - discount) * TAX_RATE;
  }

  public getCartTotals(): CartTotals {
    const subtotal = this.calculateSubtotal(this.cartItems);
    const discount = this.calculateDiscount(subtotal, this.appliedPromoCode);
    const shipping = this.calculateShipping(subtotal, this.appliedPromoCode);
    const tax = this.calculateTax(subtotal, discount);
    const total = subtotal - discount + shipping + tax;

    return {
      subtotal: parseFloat(subtotal.toFixed(2)),
      discount: parseFloat(discount.toFixed(2)),
      shipping: parseFloat(shipping.toFixed(2)),
      tax: parseFloat(tax.toFixed(2)),
      total: parseFloat(total.toFixed(2))
    };
  }

  public async clearCart(): Promise<void> {
    this.cartItems = [];
    this.appliedPromoCode = null;
    await this._saveCart();
  }
}

export const cartService = new CartService();
