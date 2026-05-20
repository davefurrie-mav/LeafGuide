
'use client';

import Image from 'next/image';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Plant } from '@/lib/plant-data';
import { AIPlantCare } from '@/components/AIPlantCare';
import { Globe, Leaf, Tag } from 'lucide-react';

interface PlantDetailsModalProps {
  plant: Plant | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PlantDetailsModal({ plant, open, onOpenChange }: PlantDetailsModalProps) {
  if (!plant) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl h-[90vh] p-0 overflow-hidden flex flex-col gap-0 border-none shadow-2xl">
        <div className="relative h-64 sm:h-80 w-full shrink-0">
          <Image
            src={plant.imageUrl}
            alt={plant.commonName}
            fill
            className="object-cover"
            priority
            data-ai-hint="plant photo"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-6 left-6 text-white">
            <h2 className="text-3xl font-bold font-headline">{plant.commonName}</h2>
            <p className="italic opacity-90 text-lg">{plant.scientificName}</p>
          </div>
        </div>

        <ScrollArea className="flex-1 p-6">
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <Tag className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Family</p>
                  <p className="text-sm font-medium">{plant.family}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <Globe className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Origin</p>
                  <p className="text-sm font-medium">{plant.origin}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                <Leaf className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Category</p>
                  <p className="text-sm font-medium">{plant.category}</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-bold font-headline mb-3 flex items-center gap-2">
                About the Species
              </h3>
              <p className="text-foreground/80 leading-relaxed text-base">
                {plant.characteristics}
              </p>
            </div>

            <Separator />

            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold font-headline">AI-Powered Care Tool</h3>
                <Badge variant="outline" className="bg-accent/10 border-accent text-accent-foreground">Beta</Badge>
              </div>
              <AIPlantCare plantName={plant.commonName} />
            </div>

            <div className="pb-6">
               <h3 className="text-xl font-bold font-headline mb-4">Quick Stats</h3>
               <div className="grid grid-cols-2 gap-4">
                 <div className="border rounded-lg p-3">
                   <p className="text-xs text-muted-foreground mb-1">Light Requirement</p>
                   <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                     <div 
                        className="h-full bg-primary" 
                        style={{ width: plant.lightRequirement === 'High' ? '100%' : plant.lightRequirement === 'Medium' ? '66%' : '33%' }}
                      />
                   </div>
                   <p className="text-xs mt-1 text-right font-medium">{plant.lightRequirement}</p>
                 </div>
                 <div className="border rounded-lg p-3">
                   <p className="text-xs text-muted-foreground mb-1">Watering Needs</p>
                   <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                     <div 
                        className="h-full bg-primary" 
                        style={{ width: plant.waterRequirement === 'High' ? '100%' : plant.waterRequirement === 'Medium' ? '66%' : '33%' }}
                      />
                   </div>
                   <p className="text-xs mt-1 text-right font-medium">{plant.waterRequirement}</p>
                 </div>
               </div>
            </div>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}
