
'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Search, SlidersHorizontal, Leaf, Info, Sprout, Wind, Camera, MessageSquare } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { PLANTS, Plant } from '@/lib/plant-data';
import { PlantDetailsModal } from '@/components/PlantDetailsModal';
import { IdentifyPlantModal } from '@/components/IdentifyPlantModal';

export default function Home() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const [isIdentifyOpen, setIsIdentifyOpen] = useState(false);

  const filteredPlants = useMemo(() => {
    return PLANTS.filter((plant) => {
      const matchesSearch = plant.commonName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          plant.scientificName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          plant.family.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = categoryFilter === 'all' || plant.category === categoryFilter;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, categoryFilter]);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 w-full bg-background/80 backdrop-blur-md border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <Leaf className="text-primary-foreground h-6 w-6" />
            </div>
            <span className="text-2xl font-bold font-headline text-primary tracking-tight">LeafGuide AI</span>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Catalog</a>
            <Link href="/forum" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-2">
               Community
            </Link>
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors">Care Guide</a>
          </div>
          <div className="flex items-center gap-2">
             <Button 
              size="sm" 
              variant="outline"
              className="hidden sm:flex border-primary/20"
              asChild
            >
              <Link href="/forum">
                <MessageSquare className="mr-2 h-4 w-4" />
                Forum
              </Link>
            </Button>
            <Button 
              size="sm" 
              className="bg-accent text-accent-foreground hover:bg-accent/80 border-none"
              onClick={() => setIsIdentifyOpen(true)}
            >
              <Camera className="mr-2 h-4 w-4" />
              Identify
            </Button>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative py-20 overflow-hidden bg-muted/30">
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[400px] h-[400px] bg-accent/20 rounded-full blur-3xl pointer-events-none" />
          
          <div className="container mx-auto px-4 relative">
            <div className="max-w-3xl">
              <Badge variant="outline" className="mb-4 bg-primary/5 border-primary/20 text-primary">
                Explore 100+ Plant Species
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold font-headline mb-6 leading-tight text-foreground">
                Your Digital <span className="text-primary underline decoration-accent/50 underline-offset-8">Botanical</span> Companion
              </h1>
              <p className="text-xl text-muted-foreground mb-10 leading-relaxed max-w-2xl">
                Discover the perfect plants for your space. Access deep botanical insights and personalized AI-driven care recommendations.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 items-center">
                <div className="relative w-full sm:max-w-md group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input 
                    placeholder="Search plants, families, or species..." 
                    className="pl-12 h-14 rounded-2xl border-primary/20 bg-background shadow-lg shadow-primary/5 focus-visible:ring-primary"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-full sm:w-[200px] h-14 rounded-2xl bg-background border-primary/20 shadow-lg shadow-primary/5">
                    <SlidersHorizontal className="mr-2 h-4 w-4" />
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Indoor">Indoor Plants</SelectItem>
                    <SelectItem value="Outdoor">Outdoor Plants</SelectItem>
                    <SelectItem value="Succulent">Succulents</SelectItem>
                    <SelectItem value="Flowering">Flowering</SelectItem>
                  </SelectContent>
                </Select>
                <Button 
                  onClick={() => setIsIdentifyOpen(true)}
                  className="h-14 px-8 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-lg shadow-primary/20 flex items-center gap-2"
                >
                  <Camera className="h-5 w-5" />
                  Identify
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Features Quick Bar */}
        <section className="bg-background py-8 border-b">
           <div className="container mx-auto px-4">
             <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
               <div className="flex items-center gap-4">
                 <div className="h-12 w-12 rounded-full bg-accent/20 flex items-center justify-center text-accent-foreground">
                   <Sprout className="h-6 w-6" />
                 </div>
                 <div>
                   <h4 className="font-bold">Expert Care</h4>
                   <p className="text-xs text-muted-foreground">Tailored AI advice</p>
                 </div>
               </div>
               <div className="flex items-center gap-4">
                 <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                   <Info className="h-6 w-6" />
                 </div>
                 <div>
                   <h4 className="font-bold">Species DB</h4>
                   <p className="text-xs text-muted-foreground">Deep botanical data</p>
                 </div>
               </div>
               <Link href="/forum" className="flex items-center gap-4 group">
                 <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 group-hover:bg-blue-200 transition-colors">
                   <MessageSquare className="h-6 w-6" />
                 </div>
                 <div>
                   <h4 className="font-bold">Community</h4>
                   <p className="text-xs text-muted-foreground">Share your grow story</p>
                 </div>
               </Link>
             </div>
           </div>
        </section>

        {/* Catalog Grid */}
        <section className="py-16 container mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold font-headline mb-2">Plant Catalog</h2>
              <p className="text-muted-foreground">Showing {filteredPlants.length} species</p>
            </div>
          </div>

          {filteredPlants.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {filteredPlants.map((plant) => (
                <Card 
                  key={plant.id} 
                  className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer rounded-2xl bg-background ring-1 ring-primary/5 hover:ring-primary/20"
                  onClick={() => setSelectedPlant(plant)}
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image 
                      src={plant.imageUrl} 
                      alt={plant.commonName} 
                      fill 
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      data-ai-hint={plant.imageHint}
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-background/80 backdrop-blur-sm text-foreground hover:bg-background border-none shadow-sm">
                        {plant.category}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold font-headline mb-1 group-hover:text-primary transition-colors">
                      {plant.commonName}
                    </h3>
                    <p className="text-sm italic text-muted-foreground mb-4">
                      {plant.scientificName}
                    </p>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex gap-2">
                         <Badge variant="secondary" className="bg-muted text-[10px] uppercase font-bold px-2 py-0">
                           {plant.lightRequirement} Light
                         </Badge>
                      </div>
                      <Button variant="ghost" size="sm" className="text-primary hover:text-primary hover:bg-primary/5 p-0 font-bold flex items-center gap-1 group/btn">
                        Details 
                        <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-muted/20 rounded-3xl border-2 border-dashed border-muted">
              <div className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="h-10 w-10 text-muted-foreground/40" />
              </div>
              <h3 className="text-2xl font-bold mb-2">No plants found</h3>
              <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
                We couldn't find any plants matching "{searchTerm}". Try another keyword or clear your filters.
              </p>
              <Button 
                variant="outline" 
                onClick={() => { setSearchTerm(''); setCategoryFilter('all'); }}
                className="rounded-xl"
              >
                Clear all filters
              </Button>
            </div>
          )}
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-16 mt-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Leaf className="h-8 w-8 text-accent" />
                <span className="text-3xl font-bold font-headline">LeafGuide AI</span>
              </div>
              <p className="text-primary-foreground/70 max-w-sm leading-relaxed text-lg">
                Empowering plant enthusiasts with AI-driven botanical knowledge. Grow happier, healthier plants with our comprehensive guide.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6 text-accent">Quick Links</h4>
              <ul className="space-y-4 text-primary-foreground/70">
                <li><Link href="/" className="hover:text-accent transition-colors">Search Catalog</Link></li>
                <li><Link href="/forum" className="hover:text-accent transition-colors">Grow Stories</Link></li>
                <li><a href="#" className="hover:text-accent transition-colors">Care Calculator</a></li>
                <li><a href="#" className="hover:text-accent transition-colors">About Us</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6 text-accent">Contact</h4>
              <ul className="space-y-4 text-primary-foreground/70">
                <li>hello@leafguide.ai</li>
                <li>123 Botanical Ave, Flora City</li>
                <li>+1 (555) GROW-NOW</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-primary-foreground/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/50">
            <p>© 2024 LeafGuide AI. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-accent">Privacy Policy</a>
              <a href="#" className="hover:text-accent">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      <PlantDetailsModal 
        plant={selectedPlant} 
        open={!!selectedPlant} 
        onOpenChange={(open) => !open && setSelectedPlant(null)} 
      />

      <IdentifyPlantModal 
        open={isIdentifyOpen} 
        onOpenChange={setIsIdentifyOpen} 
      />
    </div>
  );
}
