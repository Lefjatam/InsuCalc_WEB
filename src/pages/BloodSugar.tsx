import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Droplet, Save, AlertTriangle } from 'lucide-react';
import Layout from '@/components/Layout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { storage } from '@/utils/storage';
import { validateEntry } from '@/utils/calculator';

const BloodSugar: React.FC = () => {
  const navigate = useNavigate();
  const [currentBG, setCurrentBG] = useState('');
  const [error, setError] = useState('');
  const [settings] = useState(storage.getSettings());

  useEffect(() => {
    // Load existing blood sugar if available
    const entry = storage.getCurrentEntry();
    if (entry.currentBG) {
      setCurrentBG(entry.currentBG.toString());
    }
  }, []);

  const handleBGChange = (value: string) => {
    setCurrentBG(value);
    setError('');
  };

  const validateBG = (bg: number) => {
    const errors = validateEntry({ currentBG: bg });
    return errors.find(e => e.field === 'currentBG')?.message || '';
  };

  const getBGStatus = (bg: number) => {
    if (bg < 70) return { status: 'Low', color: 'text-destructive', bgColor: 'bg-destructive/10' };
    if (bg < 100) return { status: 'Normal', color: 'text-success', bgColor: 'bg-success-light' };
    if (bg < 180) return { status: 'Elevated', color: 'text-warning', bgColor: 'bg-warning-light' };
    return { status: 'High', color: 'text-destructive', bgColor: 'bg-destructive/10' };
  };

  const handleSave = () => {
    const bg = parseFloat(currentBG);
    const validationError = validateBG(bg);
    
    if (validationError) {
      setError(validationError);
      return;
    }

    // Save blood glucose
    const currentEntry = storage.getCurrentEntry();
    storage.saveCurrentEntry({
      ...currentEntry,
      currentBG: bg
    });

    navigate('/');
  };

  const isValid = () => {
    const bg = parseFloat(currentBG);
    return !isNaN(bg) && bg > 0 && !validateBG(bg);
  };

  const currentBGNum = parseFloat(currentBG);
  const bgStatus = !isNaN(currentBGNum) ? getBGStatus(currentBGNum) : null;

  return (
    <Layout title="Blood Sugar">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Droplet className="h-5 w-5" />
              Current Blood Glucose
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="currentBG">Blood Glucose (mg/dL)</Label>
              <Input
                id="currentBG"
                type="number"
                placeholder="Enter current blood sugar"
                value={currentBG}
                onChange={(e) => handleBGChange(e.target.value)}
                min="40"
                max="600"
                step="1"
                className={`text-lg text-center ${error ? 'border-destructive' : ''}`}
              />
              {error && (
                <p className="text-sm text-destructive">{error}</p>
              )}
            </div>

            {/* Blood Sugar Status */}
            {bgStatus && (
              <div className={`p-3 rounded-lg ${bgStatus.bgColor}`}>
                <div className="flex items-center gap-2">
                  {bgStatus.status === 'Low' || bgStatus.status === 'High' ? (
                    <AlertTriangle className={`h-4 w-4 ${bgStatus.color}`} />
                  ) : (
                    <Droplet className={`h-4 w-4 ${bgStatus.color}`} />
                  )}
                  <span className={`font-medium ${bgStatus.color}`}>
                    {bgStatus.status} Blood Sugar
                  </span>
                </div>
                {(bgStatus.status === 'Low' || bgStatus.status === 'High') && (
                  <p className="text-sm text-muted-foreground mt-1">
                    {bgStatus.status === 'Low' 
                      ? 'Consider treating low blood sugar before eating'
                      : 'High blood sugar may require correction dose'
                    }
                  </p>
                )}
              </div>
            )}

            {/* Target Information */}
            <div className="p-3 bg-muted/30 rounded-lg">
              <h4 className="font-medium text-foreground mb-2">Your Settings</h4>
              <div className="text-sm space-y-1">
                <p className="text-muted-foreground">
                  Target BG: <span className="font-medium text-foreground">{settings.targetBG} mg/dL</span>
                </p>
                <p className="text-muted-foreground">
                  Correction Factor: <span className="font-medium text-foreground">{settings.correctionFactor} mg/dL per unit</span>
                </p>
              </div>
            </div>

            <Button
              variant="success"
              size="lg"
              className="w-full"
              onClick={handleSave}
              disabled={!isValid()}
            >
              <Save className="h-4 w-4" />
              Save Blood Sugar
            </Button>
          </CardContent>
        </Card>

        {/* Help Information */}
        <div className="p-4 bg-muted/30 rounded-lg">
          <h3 className="font-medium text-foreground mb-2">Important Notes</h3>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• Enter the exact reading from your meter</li>
            <li>• Values outside 40-600 mg/dL may indicate meter error</li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default BloodSugar;