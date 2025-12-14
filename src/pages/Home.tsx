import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calculator, Search, Plus, Droplet, Clock, Settings } from 'lucide-react';
import Layout from '@/components/Layout';
import QuickActionCard from '@/components/QuickActionCard';
import PWAInstallPrompt from '@/components/PWAInstallPrompt';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { storage } from '@/utils/storage';
import { productDB } from '@/utils/productDatabase';
import { canCalculate } from '@/utils/calculator';
import { RecentProduct } from '@/types';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [recentProducts, setRecentProducts] = useState<RecentProduct[]>([]);
  const [canCalc, setCanCalc] = useState(false);

  // Add state for current entry data
  const [currentEntry, setCurrentEntry] = useState<any>({});

  useEffect(() => {
    // Load recent products
    setRecentProducts(productDB.getRecent());
    
    // Check if we can calculate and load entry data
    const entry = storage.getCurrentEntry();
    setCurrentEntry(entry);
    setCanCalc(canCalculate(entry));
  }, []);

  // Generate quick actions with dynamic content
  const getQuickActionContent = () => {
    const hasProducts = currentEntry.products && currentEntry.products.length > 0;
    const hasNutrients = currentEntry.carbsGrams || currentEntry.proteinGrams || currentEntry.fatGrams;
    const hasBloodSugar = currentEntry.currentBG;

    // Format products display
    const productsDisplay = hasProducts 
      ? currentEntry.products.map((p: any) => `${p.name} (${p.grams}g)`).join(', ')
      : '';

    return [
      {
        title: hasProducts ? 'Added Products' : 'Search Products',
        description: hasProducts 
          ? productsDisplay
          : 'Find foods and their nutrition info',
        icon: Search,
        onClick: () => navigate('/search'),
        variant: 'primary' as const
      },
      {
        title: hasNutrients ? 'Nutrients Added' : 'Manual Entry',
        description: hasNutrients
          ? `Carbs: ${currentEntry.carbsGrams?.toFixed(1) || 0}g • Protein: ${currentEntry.proteinGrams?.toFixed(1) || 0}g • Fat: ${currentEntry.fatGrams?.toFixed(1) || 0}g`
          : 'Enter carbs, protein, and fat manually',
        icon: Plus,
        onClick: () => navigate('/manual'),
        variant: 'default' as const
      },
      {
        title: hasBloodSugar ? 'Current Blood Sugar' : 'Blood Sugar',
        description: hasBloodSugar
          ? `${currentEntry.currentBG} mg/dL`
          : 'Enter your current blood glucose level',
        icon: Droplet,
        onClick: () => navigate('/blood-sugar'),
        variant: 'warning' as const
      }
    ];
  };

  const quickActions = getQuickActionContent();

  const handleRecentProduct = (recentProduct: RecentProduct) => {
    const product = productDB.getById(recentProduct.id);
    if (product) {
      const portionGrams = recentProduct.portionGrams;
      const carbsGrams = (product.carbsPer100g * portionGrams) / 100;
      const proteinGrams = (product.proteinPer100g * portionGrams) / 100;
      const fatGrams = (product.fatPer100g * portionGrams) / 100;

      const currentEntry = storage.getCurrentEntry();
      const existingProducts = currentEntry.products || [];
      storage.saveCurrentEntry({
        ...currentEntry,
        portionGrams,
        carbsGrams: (currentEntry.carbsGrams || 0) + carbsGrams,
        proteinGrams: (currentEntry.proteinGrams || 0) + proteinGrams,
        fatGrams: (currentEntry.fatGrams || 0) + fatGrams,
        products: [...existingProducts, { name: product.name, grams: portionGrams }]
      });

      navigate('/');
      window.location.reload(); // Refresh to show updated state
    }
  };

  return (
    <Layout title="" showSettings={true}>
      <div className="text-center x-6">
        {/* Welcome Section */}
        <div className="text-center py-6">
          <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <Calculator className="h-8 w-8 text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Welcome to InsuCalc</h2>
          <p className="text-muted-foreground">Your personal insulin dose calculator</p>
        </div>

        {/* Quick Actions */}
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-foreground"></h3>
          {quickActions.map((action, index) => (
            <QuickActionCard
              key={index}
              title={action.title}
              description={action.description}
              icon={action.icon}
              onClick={action.onClick}
              variant={action.variant}
            />
          ))}
        </div>

        {/* Calculate Button */}
        {canCalc && (
          <div className="pt-4">
            <Button
              variant="medical"
              size="xl"
              className="w-full"
              onClick={() => navigate('/calculate')}
            >
              <Calculator className="h-5 w-5" />
              Calculate Insulin Dose
            </Button>
          </div>
        )}


        {/* Reset Data Button */}
        <div className="pt-4">
          <Button
            variant="outline"
            className="w-full"
            onClick={() => {
              storage.saveCurrentEntry({
                portionGrams: 0,
                carbsGrams: 0,
                proteinGrams: 0,
                fatGrams: 0,
                currentBG: 0,
                products: []
              });
              window.location.reload();
            }}
          >
            Reset Data
          </Button>
        </div>
      </div>
      
      {/* PWA Install Prompt */}
      <PWAInstallPrompt />
    </Layout>
  );
};

export default Home;