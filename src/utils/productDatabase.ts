import { Product, RecentProduct } from '../types';
import { starterProducts } from '../data/products';
import { storage } from './storage';

class ProductDatabase {
  getAllProducts(): Product[] {
    const custom = storage.getCustomProducts();
    return [...starterProducts, ...custom];
  }

  search(query: string): Product[] {
    if (!query.trim()) {
      return this.getAllProducts();
    }

    const searchTerm = query.toLowerCase();
    return this.getAllProducts().filter(product =>
      product.name.toLowerCase().includes(searchTerm) ||
      product.category?.toLowerCase().includes(searchTerm)
    );
  }

  getById(id: string): Product | undefined {
    return this.getAllProducts().find(product => product.id === id);
  }

  addCustom(product: Omit<Product, 'id'>): Product {
    const id = `custom-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    const newProduct: Product = { ...product, id };
    storage.addCustomProduct(newProduct);
    return newProduct;
  }

  getRecent(): RecentProduct[] {
    return storage.getRecentProducts();
  }

  addToRecent(product: Product, portionGrams: number): void {
    const recentProduct: RecentProduct = {
      id: product.id,
      name: product.name,
      lastUsed: new Date().toISOString(),
      portionGrams
    };
    storage.addRecentProduct(recentProduct);
  }

  getProductsByCategory(): Record<string, Product[]> {
    const products = this.getAllProducts();
    const categories: Record<string, Product[]> = {};

    products.forEach(product => {
      const category = product.category || 'Other';
      if (!categories[category]) {
        categories[category] = [];
      }
      categories[category].push(product);
    });

    return categories;
  }
}

export const productDB = new ProductDatabase();