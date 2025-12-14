import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Settings as SettingsIcon, Save, RotateCcw } from 'lucide-react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { storage } from '@/utils/storage';
import { UserSettings } from '@/types';
import { useToast } from '@/hooks/use-toast';

const Settings: React.FC = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [settings, setSettings] = useState<UserSettings>(storage.getSettings());
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (field: keyof UserSettings, value: string | number) => {
    setSettings(prev => ({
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

  const validateSettings = () => {
    const newErrors: Record<string, string> = {};

    if (settings.insulinToCarbRatio <= 0 || settings.insulinToCarbRatio > 100) {
      newErrors.insulinToCarbRatio = 'Must be between 1-100 grams per unit';
    }

    if (settings.targetBG < 80 || settings.targetBG > 200) {
      newErrors.targetBG = 'Must be between 80-200 mg/dL';
    }

    if (settings.correctionFactor <= 0 || settings.correctionFactor > 200) {
      newErrors.correctionFactor = 'Must be between 1-200 mg/dL per unit';
    }

    if (settings.roundingStep <= 0 || settings.roundingStep > 5) {
      newErrors.roundingStep = 'Must be between 0.1-5 units';
    }

    if (settings.kProtein < 0 || settings.kProtein > 1) {
      newErrors.kProtein = 'Must be between 0-1';
    }

    if (settings.kFat < 0 || settings.kFat > 1) {
      newErrors.kFat = 'Must be between 0-1';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateSettings()) {
      toast({
        title: "Validation Error",
        description: "Please fix the errors before saving.",
        variant: "destructive"
      });
      return;
    }

    storage.saveSettings(settings);
    toast({
      title: "Settings Saved",
      description: "Your insulin calculation settings have been updated.",
      variant: "default"
    });
    navigate('/');
  };

  const handleReset = () => {
    const defaultSettings = {
      insulinToCarbRatio: 15,
      targetBG: 120,
      correctionFactor: 50,
      roundingStep: 0.5,
      accuracy: 'normal' as const,
      insulinType: 'Rapid-acting',
      kProtein: 0.1,
      kFat: 0.09
    };
    setSettings(defaultSettings);
    setErrors({});
    toast({
      title: "Settings Reset",
      description: "All settings have been reset to defaults.",
      variant: "default"
    });
  };

  return (
    <Layout title="Settings">
      <div className="space-y-6">
        {/* Basic Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Basic Insulin Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="insulinToCarbRatio">Insulin-to-Carb Ratio</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="insulinToCarbRatio"
                  type="number"
                  value={settings.insulinToCarbRatio}
                  onChange={(e) => handleInputChange('insulinToCarbRatio', parseFloat(e.target.value))}
                  min="1"
                  max="100"
                  step="0.5"
                  className={errors.insulinToCarbRatio ? 'border-destructive' : ''}
                />
                <span className="text-sm text-muted-foreground whitespace-nowrap">grams per unit</span>
              </div>
              {errors.insulinToCarbRatio && (
                <p className="text-sm text-destructive">{errors.insulinToCarbRatio}</p>
              )}
              <p className="text-xs text-muted-foreground">
                How many grams of carbs are covered by 1 unit of insulin
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Blood Sugar Correction */}
        <Card>
          <CardHeader>
            <CardTitle>Blood Sugar Correction</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="targetBG">Target Blood Glucose</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="targetBG"
                  type="number"
                  value={settings.targetBG}
                  onChange={(e) => handleInputChange('targetBG', parseFloat(e.target.value))}
                  min="80"
                  max="200"
                  step="5"
                  className={errors.targetBG ? 'border-destructive' : ''}
                />
                <span className="text-sm text-muted-foreground">mg/dL</span>
              </div>
              {errors.targetBG && (
                <p className="text-sm text-destructive">{errors.targetBG}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="correctionFactor">Correction Factor</Label>
              <div className="flex items-center gap-2">
                <Input
                  id="correctionFactor"
                  type="number"
                  value={settings.correctionFactor}
                  onChange={(e) => handleInputChange('correctionFactor', parseFloat(e.target.value))}
                  min="1"
                  max="200"
                  step="5"
                  className={errors.correctionFactor ? 'border-destructive' : ''}
                />
                <span className="text-sm text-muted-foreground whitespace-nowrap">mg/dL per unit</span>
              </div>
              {errors.correctionFactor && (
                <p className="text-sm text-destructive">{errors.correctionFactor}</p>
              )}
              <p className="text-xs text-muted-foreground">
                How much 1 unit of insulin lowers your blood sugar
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Advanced Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Advanced Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="roundingStep">Rounding Step</Label>
              <Select
                value={settings.roundingStep.toString()}
                onValueChange={(value) => handleInputChange('roundingStep', parseFloat(value))}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0.1">0.1 units</SelectItem>
                  <SelectItem value="0.25">0.25 units</SelectItem>
                  <SelectItem value="0.5">0.5 units</SelectItem>
                  <SelectItem value="1">1.0 units</SelectItem>
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                How to round the final insulin dose
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="accuracy">Display Accuracy</Label>
              <Select
                value={settings.accuracy}
                onValueChange={(value: 'low' | 'normal' | 'high') => handleInputChange('accuracy', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low (0 decimals)</SelectItem>
                  <SelectItem value="normal">Normal (1 decimal)</SelectItem>
                  <SelectItem value="high">High (2 decimals)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="kProtein">Protein Factor</Label>
              <Input
                id="kProtein"
                type="number"
                value={settings.kProtein}
                onChange={(e) => handleInputChange('kProtein', parseFloat(e.target.value))}
                min="0"
                max="1"
                step="0.01"
                className={errors.kProtein ? 'border-destructive' : ''}
              />
              {errors.kProtein && (
                <p className="text-sm text-destructive">{errors.kProtein}</p>
              )}
              <p className="text-xs text-muted-foreground">
                Protein to carb equivalent factor (default: 0.1)
              </p>
            </div>

            <div className="space-y-2">
              <Label htmlFor="kFat">Fat Factor</Label>
              <Input
                id="kFat"
                type="number"
                value={settings.kFat}
                onChange={(e) => handleInputChange('kFat', parseFloat(e.target.value))}
                min="0"
                max="1"
                step="0.01"
                className={errors.kFat ? 'border-destructive' : ''}
              />
              {errors.kFat && (
                <p className="text-sm text-destructive">{errors.kFat}</p>
              )}
              <p className="text-xs text-muted-foreground">
                Fat to carb equivalent factor (default: 0.09)
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            size="lg"
            className="flex-1"
            onClick={handleReset}
          >
            <RotateCcw className="h-4 w-4" />
            Reset to Defaults
          </Button>
          <Button
            variant="success"
            size="lg"
            className="flex-1"
            onClick={handleSave}
          >
            <Save className="h-4 w-4" />
            Save Settings
          </Button>
        </div>

        {/* Warning */}
        <div className="p-4 bg-warning-light border border-warning/20 rounded-lg">
          <p className="text-sm text-warning-foreground">
            <strong>Medical Disclaimer:</strong> Always consult with your healthcare provider before 
            changing insulin ratios or settings. This app is a tool to assist with calculations 
            based on your prescribed ratios.
          </p>
        </div>
      </div>
    </Layout>
  );
};

export default Settings;