import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calculator, CheckCircle, AlertTriangle, Home } from 'lucide-react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { storage } from '@/utils/storage';
import { computeDose, canCalculate } from '@/utils/calculator';
import { CalculationResult, EntryDraft, UserSettings } from '@/types';

const Calculate: React.FC = () => {
  const navigate = useNavigate();
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [entry, setEntry] = useState<Partial<EntryDraft>>({});
  const [settings, setSettings] = useState<UserSettings>(storage.getSettings());
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const currentEntry = storage.getCurrentEntry();
    const currentSettings = storage.getSettings();
    
    setEntry(currentEntry);
    setSettings(currentSettings);

    // Check if we can calculate
    if (!canCalculate(currentEntry)) {
      setError('Missing required information. Please add food items and enter your blood sugar.');
      return;
    }

    try {
      const calculationResult = computeDose(currentEntry as EntryDraft, currentSettings);
      setResult(calculationResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Calculation error occurred');
    }
  }, []);

  const handleDone = () => {
    // Clear the current entry
    storage.clearCurrentEntry();
    navigate('/');
  };

  const handleRecalculate = () => {
    navigate('/');
  };

  if (error) {
    return (
      <Layout title="Calculation Error">
        <div className="space-y-6">
          <Card className="border-destructive/20 bg-destructive/5">
            <CardContent className="p-6 text-center">
              <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
              <h2 className="text-lg font-semibold text-destructive mb-2">Cannot Calculate</h2>
              <p className="text-muted-foreground mb-6">{error}</p>
              <Button onClick={handleRecalculate} variant="default" size="lg">
                <Home className="h-4 w-4" />
                Return to Home
              </Button>
            </CardContent>
          </Card>
        </div>
      </Layout>
    );
  }

  if (!result) {
    return (
      <Layout title="Calculating...">
        <div className="flex items-center justify-center py-20">
          <div className="text-center">
            <Calculator className="h-12 w-12 text-primary mx-auto mb-4 animate-pulse" />
            <p className="text-muted-foreground">Calculating your insulin dose...</p>
          </div>
        </div>
      </Layout>
    );
  }

  const getSafetyLevel = (finalIU: number) => {
    if (finalIU <= 2) return { level: 'Low', color: 'text-success', bgColor: 'bg-success-light' };
    if (finalIU <= 10) return { level: 'Normal', color: 'text-primary', bgColor: 'bg-primary/10' };
    if (finalIU <= 20) return { level: 'Moderate', color: 'text-warning', bgColor: 'bg-warning-light' };
    return { level: 'High', color: 'text-destructive', bgColor: 'bg-destructive/10' };
  };

  const safetyLevel = getSafetyLevel(result.finalIU);

  return (
    <Layout title="Insulin Calculation">
      <div className="space-y-6">
        {/* Final Result */}
        <Card className="border-primary/20 bg-primary/5">
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2 text-2xl">
              <Calculator className="h-6 w-6" />
              Recommended Dose
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <div className="text-4xl font-bold text-primary mb-2">
              {result.breakdown.finalIU} units
            </div>
            <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm ${safetyLevel.bgColor} ${safetyLevel.color}`}>
              <CheckCircle className="h-3 w-3" />
              {safetyLevel.level} Dose
            </div>
          </CardContent>
        </Card>

        {/* Calculation Breakdown */}
        <Card>
          <CardHeader>
            <CardTitle>Calculation Breakdown</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-muted-foreground">Carbohydrate Dose</span>
              <span className="font-medium">{result.breakdown.carbDose} units</span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-muted-foreground">Protein & Fat (WBT)</span>
              <span className="font-medium">{result.breakdown.wbtDose} units</span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-muted-foreground">Blood Sugar Correction</span>
              <span className="font-medium">{result.breakdown.correction} units</span>
            </div>
            
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-muted-foreground">Total Before Rounding</span>
              <span className="font-medium">{result.breakdown.total} units</span>
            </div>
            
            <div className="flex justify-between items-center py-3 pt-4">
              <span className="font-semibold text-foreground">Final Rounded Dose</span>
              <span className="font-bold text-lg text-primary">{result.breakdown.finalIU} units</span>
            </div>
          </CardContent>
        </Card>

        {/* Input Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Input Summary</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground">Carbohydrates</p>
                <p className="font-medium">{entry.carbsGrams || 0}g</p>
              </div>
              <div>
                <p className="text-muted-foreground">Protein</p>
                <p className="font-medium">{entry.proteinGrams || 0}g</p>
              </div>
              <div>
                <p className="text-muted-foreground">Fat</p>
                <p className="font-medium">{entry.fatGrams || 0}g</p>
              </div>
              <div>
                <p className="text-muted-foreground">Blood Sugar</p>
                <p className="font-medium">{entry.currentBG} mg/dL</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Settings Used */}
        <Card>
          <CardHeader>
            <CardTitle>Settings Used</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Insulin Type</span>
              <span className="font-medium">{settings.insulinType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">I:C Ratio</span>
              <span className="font-medium">1:{settings.insulinToCarbRatio}g</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Target BG</span>
              <span className="font-medium">{settings.targetBG} mg/dL</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Correction Factor</span>
              <span className="font-medium">{settings.correctionFactor} mg/dL per unit</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Rounding</span>
              <span className="font-medium">{settings.roundingStep} units</span>
            </div>
          </CardContent>
        </Card>

        {/* Action Button */}
        <Button
          variant="medical"
          size="xl"
          className="w-full"
          onClick={handleDone}
        >
          <CheckCircle className="h-5 w-5" />
          Done
        </Button>

        {/* Medical Disclaimer */}
        <div className="p-4 bg-warning-light border border-warning/20 rounded-lg">
          <p className="text-sm text-warning-foreground">
            <strong>Medical Disclaimer:</strong> This calculation is based on your personal settings 
            and should be verified with your healthcare provider. Always double-check doses and 
            monitor blood sugar levels as directed by your medical team.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Calculate;