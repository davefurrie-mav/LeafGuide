
'use client';

import { useState, useRef } from 'react';
import { Camera, Upload, Loader2, Leaf, Info, Droplets, Sun, CheckCircle2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { identifyPlant, type IdentifyPlantOutput } from '@/ai/flows/identify-plant-flow';

export function IdentifyPlantModal({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<IdentifyPlantOutput | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      setPreview(base64);
      setLoading(true);
      setResult(null);
      try {
        const idResult = await identifyPlant({ photoDataUri: base64 });
        setResult(idResult);
      } catch (err) {
        console.error('Identification failed', err);
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const reset = () => {
    setPreview(null);
    setResult(null);
    setLoading(false);
  };

  return (
    <Dialog open={open} onOpenChange={(o) => { if(!o) reset(); onOpenChange(o); }}>
      <DialogContent className="max-w-2xl max-h-[90vh] flex flex-col p-0 overflow-hidden border-none shadow-2xl">
        <DialogHeader className="p-6 bg-primary text-primary-foreground shrink-0">
          <DialogTitle className="text-2xl font-bold flex items-center gap-2">
            <Camera className="h-6 w-6" />
            AI Plant Identifier
          </DialogTitle>
          <DialogDescription className="text-primary-foreground/80">
            Snap a photo or upload an image to identify any plant instantly.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="flex-1">
          <div className="p-6">
            {!preview ? (
              <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-primary/20 rounded-3xl bg-muted/30">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                  <Leaf className="h-10 w-10 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Ready to identify?</h3>
                <p className="text-muted-foreground text-center max-w-sm mb-8 px-4">
                  Take a clear photo of the leaves or flowers for the most accurate results.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button onClick={() => fileInputRef.current?.click()} className="rounded-xl h-12 px-6">
                    <Camera className="mr-2 h-5 w-5" />
                    Use Camera / Gallery
                  </Button>
                  <input 
                    type="file" 
                    ref={fileInputRef} 
                    className="hidden" 
                    accept="image/*" 
                    capture="environment"
                    onChange={handleFileChange}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="relative aspect-video w-full rounded-2xl overflow-hidden ring-4 ring-primary/5">
                  <img src={preview} alt="Plant preview" className="object-cover w-full h-full" />
                  {loading && (
                    <div className="absolute inset-0 bg-background/60 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
                      <Loader2 className="h-10 w-10 animate-spin text-primary" />
                      <p className="font-bold text-primary animate-pulse">Analyzing Botanical Features...</p>
                    </div>
                  )}
                </div>

                {result && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="flex items-start justify-between">
                      <div>
                        <h2 className="text-3xl font-bold text-foreground mb-1">{result.commonName}</h2>
                        <p className="text-lg italic text-muted-foreground">{result.scientificName}</p>
                      </div>
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none px-3 py-1">
                        <CheckCircle2 className="w-4 h-4 mr-1" />
                        {(result.confidence * 100).toFixed(0)}% Confidence
                      </Badge>
                    </div>

                    <div className="bg-muted/50 p-4 rounded-2xl border border-primary/10">
                      <p className="text-foreground/80 leading-relaxed">
                        {result.description}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 flex items-center gap-3">
                        <Sun className="h-6 w-6 text-orange-500" />
                        <div>
                          <p className="text-xs font-bold text-blue-900/60 uppercase">Light</p>
                          <p className="text-sm font-medium text-blue-900">{result.careSummary.light}</p>
                        </div>
                      </div>
                      <div className="p-4 rounded-2xl bg-green-50/50 border border-green-100 flex items-center gap-3">
                        <Droplets className="h-6 w-6 text-blue-500" />
                        <div>
                          <p className="text-xs font-bold text-green-900/60 uppercase">Water</p>
                          <p className="text-sm font-medium text-green-900">{result.careSummary.water}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-center pt-4">
                      <Button variant="outline" onClick={reset} className="rounded-xl">
                        Identify Another Plant
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
