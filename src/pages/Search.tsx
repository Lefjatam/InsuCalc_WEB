import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search as SearchIcon, Plus } from 'lucide-react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { productDB } from '@/utils/productDatabase';
import { storage } from '@/utils/storage';
import { Product } from '@/types';

const Search: React.FC = () => {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [portionGrams, setPortionGrams] = useState<string>('100');
  const [selectedPortionType, setSelectedPortionType] = useState<'custom' | 'preset'>('preset');

  useEffect(() => {
    // Load all products initially
    setProducts(productDB.getAllProducts());
  }, []);

  useEffect(() => {
    // Filter products based on query
    if (query.trim()) {
      setProducts(productDB.search(query));
    } else {
      setProducts(productDB.getAllProducts());
    }
  }, [query]);

  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    // Set default to preset if product has portion options, otherwise custom
    if (product.portionOptions && product.portionOptions.length > 0) {
      setSelectedPortionType('preset');
      setPortionGrams(product.portionOptions[0].grams.toString());
    } else {
      setSelectedPortionType('custom');
      setPortionGrams('100');
    }
  };

  const handleAddProduct = () => {
    if (!selectedProduct) return;

    const portion = parseFloat(portionGrams) || 100;
    const carbsGrams = (selectedProduct.carbsPer100g * portion) / 100;
    const proteinGrams = (selectedProduct.proteinPer100g * portion) / 100;
    const fatGrams = (selectedProduct.fatPer100g * portion) / 100;

    // Save to current entry
    const currentEntry = storage.getCurrentEntry();
    const existingProducts = currentEntry.products || [];
    storage.saveCurrentEntry({
      ...currentEntry,
      portionGrams: portion,
      carbsGrams: (currentEntry.carbsGrams || 0) + carbsGrams,
      proteinGrams: (currentEntry.proteinGrams || 0) + proteinGrams,
      fatGrams: (currentEntry.fatGrams || 0) + fatGrams,
      products: [...existingProducts, { name: selectedProduct.name, grams: portion }]
    });

    // Add to recent products
    productDB.addToRecent(selectedProduct, portion);

    // Navigate back to home
    navigate('/');
  };

  const categorizedProducts = productDB.getProductsByCategory();

  return (
    <Layout title="Search Products">
      <div className="space-y-6">
        {/* Search Input */}
        <div className="relative">
          <SearchIcon className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search for foods..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Selected Product */}
        {selectedProduct && (
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-4">
              <h3 className="font-semibold text-foreground mb-2">{selectedProduct.name}</h3>
              <div className="grid grid-cols-3 gap-4 mb-4 text-sm">
                <div>
                  <p className="text-muted-foreground">Carbs</p>
                  <p className="font-medium">{selectedProduct.carbsPer100g}g</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Protein</p>
                  <p className="font-medium">{selectedProduct.proteinPer100g}g</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Fat</p>
                  <p className="font-medium">{selectedProduct.fatPer100g}g</p>
                </div>
              </div>
              
              {/* Portion Selection */}
              {selectedProduct.portionOptions && selectedProduct.portionOptions.length > 0 && (
                <div className="space-y-2 mb-3">
                  <label className="text-sm text-muted-foreground">Quick portions</label>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedProduct.portionOptions.map((option, idx) => (
                      <Button
                        key={idx}
                        variant={selectedPortionType === 'preset' && portionGrams === option.grams.toString() ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => {
                          setSelectedPortionType('preset');
                          setPortionGrams(option.grams.toString());
                        }}
                        className="h-auto py-2 px-3 text-left flex flex-col items-start"
                      >
                        <span className="font-medium text-xs">{option.label}</span>
                        <span className="text-xs text-muted-foreground">{option.grams}g</span>
                      </Button>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="flex gap-2 items-end">
                <div className="flex-1">
                  <label className="text-sm text-muted-foreground">
                    {selectedProduct.portionOptions && selectedProduct.portionOptions.length > 0 ? 'Custom amount (grams)' : 'Portion (grams)'}
                  </label>
                  <Input
                    type="number"
                    value={portionGrams}
                    onChange={(e) => {
                      setSelectedPortionType('custom');
                      setPortionGrams(e.target.value);
                    }}
                    min="1"
                    max="2000"
                  />
                </div>
                <Button onClick={handleAddProduct}>
                  <Plus className="h-4 w-4 mr-2" />
                  Add
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Products List */}
        <div className="space-y-4">
          {query.trim() ? (
            // Search Results
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-foreground">Search Results</h3>
              {products.length === 0 ? (
                <p className="text-muted-foreground text-center py-8">No products found</p>
              ) : (
                products.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isSelected={selectedProduct?.id === product.id}
                    onClick={() => handleProductSelect(product)}
                  />
                ))
              )}
            </div>
          ) : (
            // Categories
            Object.entries(categorizedProducts).map(([category, categoryProducts]) => (
              <div key={category} className="space-y-2">
                <h3 className="text-lg font-semibold text-foreground">{category}</h3>
                {categoryProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isSelected={selectedProduct?.id === product.id}
                    onClick={() => handleProductSelect(product)}
                  />
                ))}
              </div>
            ))
          )}
        </div>
      </div>
    </Layout>
  );
};

interface ProductCardProps {
  product: Product;
  isSelected: boolean;
  onClick: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, isSelected, onClick }) => {
  return (
    <Card 
      className={`cursor-pointer transition-all duration-200 hover:scale-105 border-2 ${
        isSelected 
          ? 'border-primary bg-primary/10' 
          : 'hover:bg-accent/50'
      }`}
      onClick={onClick}
    >
      <CardContent className="p-3">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-medium text-foreground">{product.name}</h4>
            <p className="text-sm text-muted-foreground">
              {product.carbsPer100g}g carbs • {product.proteinPer100g}g protein • {product.fatPer100g}g fat
            </p>
          </div>
          {isSelected && (
            <div className="bg-primary text-primary-foreground rounded-full p-1">
              <Plus className="h-3 w-3" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default Search;