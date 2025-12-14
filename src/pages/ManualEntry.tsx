import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Save } from 'lucide-react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { storage } from '@/utils/storage';
import { validateEntry } from '@/utils/calculator';

const ManualEntry: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    carbsGrams: '',
    proteinGrams: '',
    fatGrams: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});


  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const entry = {
      carbsGrams: parseFloat(formData.carbsGrams) || 0,
      proteinGrams: parseFloat(formData.proteinGrams) || 0,
      fatGrams: parseFloat(formData.fatGrams) || 0
    };

    const validationErrors = validateEntry(entry);
    const errorMap: Record<string, string> = {};

    validationErrors.forEach(error => {
      errorMap[error.field] = error.message;
    });

    // Check if at least one nutrient is provided
    if (entry.carbsGrams === 0 && entry.proteinGrams === 0 && entry.fatGrams === 0) {
      errorMap.general = 'Please enter at least one nutrient value';
    }

    setErrors(errorMap);
    return Object.keys(errorMap).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) return;

    const currentEntry = storage.getCurrentEntry();
    const newEntry = {
      carbsGrams: parseFloat(formData.carbsGrams) || 0,
      proteinGrams: parseFloat(formData.proteinGrams) || 0,
      fatGrams: parseFloat(formData.fatGrams) || 0
    };

    // Add to existing entry
    storage.saveCurrentEntry({
      ...currentEntry,
      carbsGrams: (currentEntry.carbsGrams || 0) + newEntry.carbsGrams,
      proteinGrams: (currentEntry.proteinGrams || 0) + newEntry.proteinGrams,
      fatGrams: (currentEntry.fatGrams || 0) + newEntry.fatGrams
    });

    navigate('/');
  };

  const isFormValid = () => {
    const hasNutrients = parseFloat(formData.carbsGrams) > 0 || 
                        parseFloat(formData.proteinGrams) > 0 || 
                        parseFloat(formData.fatGrams) > 0;
    return hasNutrients && Object.keys(errors).length === 0;
  };

  return (
    <Layout title="Manual Entry">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Enter Nutrition Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">

            {/* Carbohydrates */}
            <div className="space-y-2">
              <Label htmlFor="carbs">Carbohydrates (grams) *</Label>
              <Input
                id="carbs"
                type="number"
                placeholder="0"
                value={formData.carbsGrams}
                onChange={(e) => handleInputChange('carbsGrams', e.target.value)}
                min="0"
                max="300"
                step="0.1"
                className={errors.carbsGrams ? 'border-destructive' : ''}
              />
              {errors.carbsGrams && (
                <p className="text-sm text-destructive">{errors.carbsGrams}</p>
              )}
            </div>

            {/* Protein */}
            <div className="space-y-2">
              <Label htmlFor="protein">Protein (grams)</Label>
              <Input
                id="protein"
                type="number"
                placeholder="0"
                value={formData.proteinGrams}
                onChange={(e) => handleInputChange('proteinGrams', e.target.value)}
                min="0"
                max="200"
                step="0.1"
                className={errors.proteinGrams ? 'border-destructive' : ''}
              />
              {errors.proteinGrams && (
                <p className="text-sm text-destructive">{errors.proteinGrams}</p>
              )}
            </div>

            {/* Fat */}
            <div className="space-y-2">
              <Label htmlFor="fat">Fat (grams)</Label>
              <Input
                id="fat"
                type="number"
                placeholder="0"
                value={formData.fatGrams}
                onChange={(e) => handleInputChange('fatGrams', e.target.value)}
                min="0"
                max="200"
                step="0.1"
                className={errors.fatGrams ? 'border-destructive' : ''}
              />
              {errors.fatGrams && (
                <p className="text-sm text-destructive">{errors.fatGrams}</p>
              )}
            </div>

            {/* General Error */}
            {errors.general && (
              <div className="p-3 bg-destructive/10 border border-destructive/20 rounded-md">
                <p className="text-sm text-destructive">{errors.general}</p>
              </div>
            )}

            {/* Save Button */}
            <Button
              variant="success"
              size="lg"
              className="w-full"
              onClick={handleSave}
              disabled={!isFormValid()}
            >
              <Save className="h-4 w-4" />
              Add & Continue
            </Button>
          </CardContent>
        </Card>

        {/* Help Text */}
        <div className="p-4 bg-muted/30 rounded-lg">
          <h3 className="font-medium text-foreground mb-2">Tips</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Enter at least one nutrient value (carbs, protein, or fat)</li>
            <li>• Carbohydrates have the most impact on insulin dose</li>
            <li>• Protein and fat are used for extended insulin calculation</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default ManualEntry;