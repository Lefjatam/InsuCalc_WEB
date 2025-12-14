import { UserSettings, Product, RecentProduct, EntryDraft } from '../types';

const STORAGE_KEYS = {
  SETTINGS: 'insucalc.settings',
  CUSTOM_PRODUCTS: 'insucalc.products.custom',
  RECENT_PRODUCTS: 'insucalc.products.recent',
  CURRENT_ENTRY: 'insucalc.session.currentEntry'
} as const;

class StorageManager {
  private get<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch {
      return null;
    }
  }

  private set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
    }
  }

  // Settings management
  getSettings(): UserSettings {
    return this.get<UserSettings>(STORAGE_KEYS.SETTINGS) || {
      insulinToCarbRatio: 15, // 15g carbs per 1 IU
      targetBG: 120, // mg/dL
      correctionFactor: 50, // 50 mg/dL per 1 IU
      roundingStep: 0.5,
      accuracy: 'normal',
      insulinType: 'Rapid-acting',
      kProtein: 0.1,
      kFat: 0.09
    };
  }

  saveSettings(settings: Partial<UserSettings>): void {
    const current = this.getSettings();
    this.set(STORAGE_KEYS.SETTINGS, { ...current, ...settings });
  }

  // Custom products
  getCustomProducts(): Product[] {
    return this.get<Product[]>(STORAGE_KEYS.CUSTOM_PRODUCTS) || [];
  }

  addCustomProduct(product: Product): void {
    const products = this.getCustomProducts();
    const existing = products.find(p => p.id === product.id);
    
    if (existing) {
      Object.assign(existing, product);
    } else {
      products.push(product);
    }
    
    this.set(STORAGE_KEYS.CUSTOM_PRODUCTS, products);
  }

  // Recent products
  getRecentProducts(): RecentProduct[] {
    return this.get<RecentProduct[]>(STORAGE_KEYS.RECENT_PRODUCTS) || [];
  }

  addRecentProduct(product: RecentProduct): void {
    const recent = this.getRecentProducts();
    const filtered = recent.filter(p => p.id !== product.id);
    filtered.unshift(product);
    
    // Keep only last 10
    this.set(STORAGE_KEYS.RECENT_PRODUCTS, filtered.slice(0, 10));
  }

  // Current entry (session data)
  getCurrentEntry(): Partial<EntryDraft> {
    return this.get<Partial<EntryDraft>>(STORAGE_KEYS.CURRENT_ENTRY) || {};
  }

  saveCurrentEntry(entry: Partial<EntryDraft>): void {
    const current = this.getCurrentEntry();
    this.set(STORAGE_KEYS.CURRENT_ENTRY, { ...current, ...entry });
  }

  clearCurrentEntry(): void {
    this.set(STORAGE_KEYS.CURRENT_ENTRY, {});
  }
}

export const storage = new StorageManager();
