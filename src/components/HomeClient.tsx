"use client";

import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PropertyCard, Property } from "@/components/PropertyCard";
import { Search, Home, MapPin, DollarSign } from "lucide-react";
import { ExpertiseSection } from "./ExpertiseSection";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function HomeClient({ properties }: { properties: Property[] }) {
  const router = useRouter();
  const [city, setCity] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [priceRange, setPriceRange] = useState('');

  const handleSearch = (offerType: "Vente" | "Location") => {
    const params = new URLSearchParams();
    params.append('offer', offerType);
    if (city) params.append('city', city);
    if (propertyType) params.append('type', propertyType);
    if (priceRange) params.append('price', priceRange);
    
    router.push(`/properties?${params.toString()}`);
  };
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants: any = {
    hidden: { opacity: 0, y: 50 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-slate-950 pb-12">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center pt-24 pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-slate-900/60 z-10" />
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Modern luxury home"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-20 w-full max-w-5xl mx-auto px-4 flex flex-col items-center mt-8">
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white text-center mb-8 md:mb-10 drop-shadow-xl px-2"
          >
            Trouvez la maison de vos rêves au Maroc
          </motion.h1>

          {/* Search Bar Container */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="w-full max-w-4xl mx-auto bg-white/70 dark:bg-slate-900/70 backdrop-blur-md rounded-2xl md:rounded-[2rem] p-4 md:p-6 shadow-2xl border border-white/40 dark:border-slate-700/50"
          >
            <Tabs defaultValue="buy" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6 bg-slate-100 dark:bg-slate-800/50 rounded-xl p-2 h-auto">
                <TabsTrigger value="buy" className="font-bold text-lg py-3 rounded-lg data-[state=active]:bg-white dark:data-[state=active]:bg-slate-900 data-[state=active]:shadow-sm">Acheter</TabsTrigger>
                <TabsTrigger value="rent" className="font-bold text-lg py-3 rounded-lg data-[state=active]:bg-white dark:data-[state=active]:bg-slate-900 data-[state=active]:shadow-sm">Louer</TabsTrigger>
                <TabsTrigger value="sell" className="font-bold text-lg py-3 rounded-lg data-[state=active]:bg-white dark:data-[state=active]:bg-slate-900 data-[state=active]:shadow-sm">Vendre</TabsTrigger>
              </TabsList>
              
              <TabsContent value="buy">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-2 mt-4">
                  <Select onValueChange={(val) => setCity(val as string)}>
                    <SelectTrigger className="h-14 text-lg rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm focus:ring-primary">
                      <SelectValue placeholder="Ville" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Agadir">Agadir</SelectItem>
                      <SelectItem value="Casablanca">Casablanca</SelectItem>
                      <SelectItem value="Marrakech">Marrakech</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select onValueChange={(val) => setPropertyType(val as string)}>
                    <SelectTrigger className="h-14 text-lg rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm focus:ring-primary">
                      <SelectValue placeholder="Type de bien" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Appartement">Appartement</SelectItem>
                      <SelectItem value="Villa">Villa</SelectItem>
                      <SelectItem value="Bureau">Bureau</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select onValueChange={(val) => setPriceRange(val as string)}>
                    <SelectTrigger className="h-14 text-lg rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm focus:ring-primary">
                      <SelectValue placeholder="Prix" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="< 500k">&lt; 500k</SelectItem>
                      <SelectItem value="500k-1M">500k - 1M</SelectItem>
                      <SelectItem value="1M+">1M+</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button onClick={() => handleSearch('Vente')} size="lg" className="h-14 w-full text-xl font-bold rounded-xl shadow-md hover:shadow-lg transition-all">
                    <Search className="mr-2 w-5 h-5"/> Rechercher
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="rent">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-2 mt-4">
                  <Select onValueChange={(val) => setCity(val as string)}>
                    <SelectTrigger className="h-14 text-lg rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm focus:ring-primary">
                      <SelectValue placeholder="Ville" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Agadir">Agadir</SelectItem>
                      <SelectItem value="Casablanca">Casablanca</SelectItem>
                      <SelectItem value="Marrakech">Marrakech</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select onValueChange={(val) => setPropertyType(val as string)}>
                    <SelectTrigger className="h-14 text-lg rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm focus:ring-primary">
                      <SelectValue placeholder="Type de bien" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Appartement">Appartement</SelectItem>
                      <SelectItem value="Villa">Villa</SelectItem>
                      <SelectItem value="Bureau">Bureau</SelectItem>
                    </SelectContent>
                  </Select>

                  <Select onValueChange={(val) => setPriceRange(val as string)}>
                    <SelectTrigger className="h-14 text-lg rounded-xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm focus:ring-primary">
                      <SelectValue placeholder="Prix" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="< 500k">&lt; 500k</SelectItem>
                      <SelectItem value="500k-1M">500k - 1M</SelectItem>
                      <SelectItem value="1M+">1M+</SelectItem>
                    </SelectContent>
                  </Select>

                  <Button onClick={() => handleSearch('Location')} size="lg" className="h-14 w-full text-xl font-bold rounded-xl shadow-md hover:shadow-lg transition-all">
                    <Search className="mr-2 w-5 h-5"/> Rechercher
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="sell">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative flex-1">
                    <Home className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
                    <Input 
                      placeholder="Entrez l'adresse de votre bien" 
                      className="pl-14 py-4 md:py-7 text-base md:text-lg rounded-xl md:rounded-2xl border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 w-full shadow-inner focus-visible:ring-primary h-auto"
                    />
                  </div>
                  <Button size="lg" className="py-4 md:py-7 px-8 md:px-10 text-lg md:text-xl font-bold rounded-xl md:rounded-2xl h-auto shadow-lg hover:shadow-xl transition-all w-full md:w-auto">Estimation</Button>
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </section>

      {/* Featured Properties Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="mb-14 text-center">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white mb-6">Nouveaux biens</h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Découvrez les biens récents disponibles au Maroc, sélectionnés pour vous.</p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10"
        >
          {properties.map((property) => (
            <motion.div key={property._id} variants={itemVariants}>
              <PropertyCard property={property} />
            </motion.div>
          ))}
        </motion.div>
      </section>

      <ExpertiseSection />

      {/* Our Services Section */}
      <section className="bg-slate-50 dark:bg-slate-900/30 py-24 border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6">Nos Services</h2>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto">
              Des solutions immobilières sur mesure, pour acheter, louer ou vendre.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <Card className="hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 border border-slate-100 dark:border-slate-800 shadow-md bg-white dark:bg-slate-900 rounded-3xl overflow-hidden">
              <CardHeader className="text-center py-12 px-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 transition-transform hover:scale-110 duration-300">
                  <MapPin className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Acheter</CardTitle>
                <CardDescription className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  Trouvez la maison de vos rêves grâce à une large sélection et une expérience photo immersive.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 border border-slate-100 dark:border-slate-800 shadow-md bg-white dark:bg-slate-900 rounded-3xl overflow-hidden">
              <CardHeader className="text-center py-12 px-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 transition-transform hover:scale-110 duration-300">
                  <Home className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Louer</CardTitle>
                <CardDescription className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  Nous créons une expérience de location fluide et rapide.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:-translate-y-2 hover:shadow-2xl transition-all duration-300 border border-slate-100 dark:border-slate-800 shadow-md bg-white dark:bg-slate-900 rounded-3xl overflow-hidden">
              <CardHeader className="text-center py-12 px-8">
                <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 transition-transform hover:scale-110 duration-300">
                  <DollarSign className="w-10 h-10 text-primary" />
                </div>
                <CardTitle className="text-2xl font-bold mb-4 text-slate-900 dark:text-white">Vendre</CardTitle>
                <CardDescription className="text-base leading-relaxed text-slate-600 dark:text-slate-400">
                  Quel que soit votre projet de vente, nous vous accompagnons vers le succès.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}
