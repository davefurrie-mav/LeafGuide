
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { intelligentPlantCareRecommendations, type IntelligentPlantCareOutput } from '@/ai/flows/intelligent-plant-care-recommendations';
import { Loader2, Droplets, Sun, Sprout, Info } from 'lucide-react';

interface AIPlantCareProps {
  plantName: string;
}

export function AIPlantCare({ plantName }: AIPlantCareProps) {
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<IntelligentPlantCareOutput | null>(null);

  const handleGenerate = async () => {
    setLoading(true);
    try {
      const result = await intelligentPlantCareRecommendations({ plantName });
      setRecommendations(result);
    } catch (error) {
      console.error('Failed to get care recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      {!recommendations && !loading && (
        <div className="flex flex-col items-center justify-center p-8 bg-muted/50 rounded-xl border border-dashed border-primary/30">
          <p className="text-muted-foreground mb-4 text-center">
            Need expert advice? Generate a personalized care guide for your {plantName} using our AI.
          </p>
          <Button onClick={handleGenerate} className="bg-primary hover:bg-primary/90">
            <Sprout className="mr-2 h-4 w-4" />
            Generate AI Care Plan
          </Button>
        </div>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center p-12 space-y-4">
          <Loader2 className="h-10 w-10 animate-spin text-primary" />
          <p className="text-lg font-medium animate-pulse text-primary">Consulting botanical experts...</p>
        </div>
      )}

      {recommendations && (
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="border-none shadow-sm bg-accent/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Droplets className="h-4 w-4 text-blue-500" />
                Watering Guide
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground/80 leading-relaxed">{recommendations.watering}</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-accent/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Sun className="h-4 w-4 text-orange-400" />
                Light Requirements
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground/80 leading-relaxed">{recommendations.light}</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-accent/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Sprout className="h-4 w-4 text-green-600" />
                Soil & Nutrients
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground/80 leading-relaxed">{recommendations.soil}</p>
            </CardContent>
          </Card>

          <Card className="border-none shadow-sm bg-accent/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <Info className="h-4 w-4 text-primary" />
                Pro Growth Tips
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground/80 leading-relaxed">{recommendations.additionalTips}</p>
            </CardContent>
          </Card>
          
          <div className="sm:col-span-2 flex justify-center pt-2">
            <Button variant="ghost" size="sm" onClick={() => setRecommendations(null)} className="text-muted-foreground hover:text-primary">
              Regenerate Advice
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
