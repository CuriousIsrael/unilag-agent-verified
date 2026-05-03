"use client"

import { useState, useMemo, useCallback, useEffect } from "react"
import dynamic from "next/dynamic"
import { motion, AnimatePresence } from "framer-motion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  Search, Filter, MapPin, Utensils, Bus, BookOpen, Briefcase, 
  SlidersHorizontal, X, Navigation, Star, Clock, DollarSign,
  GraduationCap, Sparkles, ChevronDown, ChevronUp
} from "lucide-react"
import Header from "@/components/Header"
import HeroSection from "@/components/HeroSection"
import VendorCard from "@/components/VendorCard"
import AcademicCard from "@/components/AcademicCard"
import HustleCard from "@/components/HustleCard"
import ChatInterface from "@/components/ChatInterface"
import { 
  foodVendors, transportVendors, academicResources, sideHustles,
  subjects, levels, hustleCategories, UNILAG_CENTER 
} from "@/lib/data"
import { Vendor, AcademicResource, SideHustle } from "@/types"
import { cn } from "@/lib/utils"

// Dynamic import for Map (client-side only)
const Map = dynamic(() => import("@/components/Map"), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full rounded-2xl bg-muted animate-pulse flex items-center justify-center">
      <MapPin className="w-8 h-8 text-muted-foreground animate-bounce" />
    </div>
  ),
})

export default function Home() {
  const [activeTab, setActiveTab] = useState("chat")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedVendor, setSelectedVendor] = useState<Vendor | null>(null)
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [showFilters, setShowFilters] = useState(false)

  // Filter states
  const [foodFilter, setFoodFilter] = useState("all")
  const [transportFilter, setTransportFilter] = useState("all")
  const [subjectFilter, setSubjectFilter] = useState("All")
  const [levelFilter, setLevelFilter] = useState("All")
  const [hustleFilter, setHustleFilter] = useState("All")
  const [priceFilter, setPriceFilter] = useState("all")

  // Get user location
  useEffect(() => {
    if (typeof window !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          })
        },
        () => {
          // Default to UNILAG center if location denied
          setUserLocation({ lat: UNILAG_CENTER[0], lng: UNILAG_CENTER[1] })
        }
      )
    }
  }, [])

  // Filtered data
  const filteredFood = useMemo(() => {
    return foodVendors.filter((v) => {
      const matchesSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      const matchesCategory = foodFilter === "all" || v.category.toLowerCase().includes(foodFilter.toLowerCase())
      const matchesPrice = priceFilter === "all" || 
        (priceFilter === "cheap" && v.priceRange === "low") ||
        (priceFilter === "mid" && v.priceRange === "mid") ||
        (priceFilter === "high" && v.priceRange === "high")
      return matchesSearch && matchesCategory && matchesPrice
    })
  }, [searchQuery, foodFilter, priceFilter])

  const filteredTransport = useMemo(() => {
    return transportVendors.filter((v) => {
      const matchesSearch = v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = transportFilter === "all" || v.category.toLowerCase().includes(transportFilter.toLowerCase())
      return matchesSearch && matchesCategory
    })
  }, [searchQuery, transportFilter])

  const filteredAcademic = useMemo(() => {
    return academicResources.filter((r) => {
      const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.subject.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesSubject = subjectFilter === "All" || r.subject === subjectFilter
      const matchesLevel = levelFilter === "All" || r.level === levelFilter
      return matchesSearch && matchesSubject && matchesLevel
    })
  }, [searchQuery, subjectFilter, levelFilter])

  const filteredHustles = useMemo(() => {
    return sideHustles.filter((h) => {
      const matchesSearch = h.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        h.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        h.skills.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
      const matchesCategory = hustleFilter === "All" || h.category === hustleFilter
      return matchesSearch && matchesCategory
    })
  }, [searchQuery, hustleFilter])

  const handleVendorSelect = useCallback((vendor: Vendor) => {
    setSelectedVendor(vendor)
  }, [])

  const handleGetDirections = useCallback((vendor: Vendor) => {
    const url = `https://www.openstreetmap.org/directions?from=${userLocation?.lat || UNILAG_CENTER[0]},${userLocation?.lng || UNILAG_CENTER[1]}&to=${vendor.coordinates[0]},${vendor.coordinates[1]}`
    window.open(url, "_blank")
  }, [userLocation])

  const foodCategories = ["all", "Local Cuisine", "Campus Cafeteria", "Food Court", "Snacks & Drinks", "Buka Style", "Fast Food", "Cafe"]
  const transportCategories = ["all", "Campus Bus", "Tricycle", "Motorcycle", "Ride Hailing", "Public Bus", "Carpool"]

  return (
    <div className="min-h-screen bg-background">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />

      <AnimatePresence mode="wait">
        {activeTab === "chat" && (
          <motion.div
            key="chat"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <HeroSection onTabChange={setActiveTab} />

            <div className="container mx-auto px-4 py-8">
              <div className="grid lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
                {/* Chat Interface */}
                <div className="lg:col-span-2 h-[600px] lg:h-[700px]">
                  <ChatInterface />
                </div>

                {/* Quick Stats Sidebar */}
                <div className="space-y-4">
                  <div className="bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl p-6 text-white">
                    <h3 className="font-bold text-lg mb-2">Why UNILAG Agent?</h3>
                    <ul className="space-y-2 text-sm text-blue-100">
                      <li className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4" />
                        100% Free — No credit card needed
                      </li>
                      <li className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        Live map with real locations
                      </li>
                      <li className="flex items-center gap-2">
                        <GraduationCap className="w-4 h-4" />
                        AI-powered instant answers
                      </li>
                      <li className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4" />
                        Global academic resources
                      </li>
                    </ul>
                  </div>

                  <div className="bg-card rounded-2xl p-6 border shadow-sm">
                    <h3 className="font-bold text-sm mb-4">Popular Searches</h3>
                    <div className="flex flex-wrap gap-2">
                      {["Jollof Rice", "Keke to Yaba", "Calculus PDF", "Tutorial Job", "Late Night Food", "Cheap Transport"].map((tag) => (
                        <button
                          key={tag}
                          onClick={() => {
                            setSearchQuery(tag)
                            if (tag.includes("Food") || tag.includes("Rice") || tag.includes("Night")) setActiveTab("food")
                            else if (tag.includes("Transport") || tag.includes("Keke")) setActiveTab("transport")
                            else if (tag.includes("PDF") || tag.includes("Calculus")) setActiveTab("academic")
                            else if (tag.includes("Job") || tag.includes("Tutorial")) setActiveTab("hustle")
                          }}
                          className="text-xs px-3 py-1.5 rounded-full bg-muted hover:bg-primary/10 hover:text-primary transition-colors"
                        >
                          {tag}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-card rounded-2xl p-6 border shadow-sm">
                    <h3 className="font-bold text-sm mb-3">Campus Emergency</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center justify-between p-2 rounded-lg bg-red-50 dark:bg-red-900/20">
                        <span className="text-red-700 dark:text-red-300 font-medium">Security</span>
                        <a href="tel:+2348031234567" className="text-red-600 dark:text-red-400 font-bold">0803-123-4567</a>
                      </div>
                      <div className="flex items-center justify-between p-2 rounded-lg bg-amber-50 dark:bg-amber-900/20">
                        <span className="text-amber-700 dark:text-amber-300 font-medium">Health Center</span>
                        <a href="tel:+2348037654321" className="text-amber-600 dark:text-amber-400 font-bold">0803-765-4321</a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* FOOD TAB */}
        {activeTab === "food" && (
          <motion.div
            key="food"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="container mx-auto px-4 py-6"
          >
            <div className="max-w-7xl mx-auto">
              {/* Search & Filters */}
              <div className="flex flex-col gap-4 mb-6">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search food vendors, dishes, or locations..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setShowFilters(!showFilters)}
                    className={cn(showFilters && "bg-primary/10")}
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                  </Button>
                </div>

                <AnimatePresence>
                  {showFilters && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 rounded-xl bg-muted space-y-3">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Category</p>
                          <div className="flex flex-wrap gap-2">
                            {foodCategories.map((cat) => (
                              <button
                                key={cat}
                                onClick={() => setFoodFilter(cat)}
                                className={cn(
                                  "text-xs px-3 py-1.5 rounded-full transition-all",
                                  foodFilter === cat
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-background hover:bg-primary/10"
                                )}
                              >
                                {cat === "all" ? "All" : cat}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Price Range</p>
                          <div className="flex flex-wrap gap-2">
                            {["all", "cheap", "mid", "high"].map((price) => (
                              <button
                                key={price}
                                onClick={() => setPriceFilter(price)}
                                className={cn(
                                  "text-xs px-3 py-1.5 rounded-full transition-all",
                                  priceFilter === price
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-background hover:bg-primary/10"
                                )}
                              >
                                {price === "all" ? "All" : price === "cheap" ? "Budget" : price === "mid" ? "Moderate" : "NNN Premium"}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Map + List Layout */}
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Map */}
                <div className="h-[400px] lg:h-[600px] rounded-2xl overflow-hidden shadow-lg">
                  <Map
                    vendors={filteredFood}
                    userLocation={userLocation}
                    center={UNILAG_CENTER}
                    zoom={15}
                    onVendorClick={handleVendorSelect}
                    selectedVendor={selectedVendor}
                  />
                </div>

                {/* Vendor List */}
                <ScrollArea className="h-[400px] lg:h-[600px]">
                  <div className="space-y-4 pr-4">
                    {filteredFood.length === 0 ? (
                      <div className="text-center py-12">
                        <Utensils className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">No food vendors found matching your criteria.</p>
                        <Button variant="link" onClick={() => { setSearchQuery(""); setFoodFilter("all"); setPriceFilter("all") }}>
                          Clear filters
                        </Button>
                      </div>
                    ) : (
                      filteredFood.map((vendor, idx) => (
                        <VendorCard
                          key={vendor.id}
                          vendor={vendor}
                          onSelect={handleVendorSelect}
                          onGetDirections={handleGetDirections}
                          index={idx}
                        />
                      ))
                    )}
                  </div>
                </ScrollArea>
              </div>
            </div>
          </motion.div>
        )}

        {/* TRANSPORT TAB */}
        {activeTab === "transport" && (
          <motion.div
            key="transport"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="container mx-auto px-4 py-6"
          >
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col gap-4 mb-6">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search transport options, routes, or destinations..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setShowFilters(!showFilters)}
                    className={cn(showFilters && "bg-primary/10")}
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                  </Button>
                </div>

                <AnimatePresence>
                  {showFilters && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 rounded-xl bg-muted">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Transport Type</p>
                        <div className="flex flex-wrap gap-2">
                          {transportCategories.map((cat) => (
                            <button
                              key={cat}
                              onClick={() => setTransportFilter(cat)}
                              className={cn(
                                "text-xs px-3 py-1.5 rounded-full transition-all",
                                transportFilter === cat
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-background hover:bg-primary/10"
                              )}
                            >
                              {cat === "all" ? "All" : cat}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div className="h-[400px] lg:h-[600px] rounded-2xl overflow-hidden shadow-lg">
                  <Map
                    vendors={filteredTransport}
                    userLocation={userLocation}
                    center={UNILAG_CENTER}
                    zoom={15}
                    onVendorClick={handleVendorSelect}
                    selectedVendor={selectedVendor}
                  />
                </div>

                <ScrollArea className="h-[400px] lg:h-[600px]">
                  <div className="space-y-4 pr-4">
                    {filteredTransport.length === 0 ? (
                      <div className="text-center py-12">
                        <Bus className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">No transport options found.</p>
                        <Button variant="link" onClick={() => { setSearchQuery(""); setTransportFilter("all") }}>
                          Clear filters
                        </Button>
                      </div>
                    ) : (
                      filteredTransport.map((vendor, idx) => (
                        <VendorCard
                          key={vendor.id}
                          vendor={vendor}
                          onSelect={handleVendorSelect}
                          onGetDirections={handleGetDirections}
                          index={idx}
                        />
                      ))
                    )}
                  </div>
                </ScrollArea>
              </div>
            </div>
          </motion.div>
        )}

        {/* ACADEMIC TAB */}
        {activeTab === "academic" && (
          <motion.div
            key="academic"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="container mx-auto px-4 py-6"
          >
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col gap-4 mb-6">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search courses, subjects, or topics..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setShowFilters(!showFilters)}
                    className={cn(showFilters && "bg-primary/10")}
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                  </Button>
                </div>

                <AnimatePresence>
                  {showFilters && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 rounded-xl bg-muted space-y-3">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Subject</p>
                          <div className="flex flex-wrap gap-2">
                            {subjects.map((subj) => (
                              <button
                                key={subj}
                                onClick={() => setSubjectFilter(subj)}
                                className={cn(
                                  "text-xs px-3 py-1.5 rounded-full transition-all",
                                  subjectFilter === subj
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-background hover:bg-primary/10"
                                )}
                              >
                                {subj}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Level</p>
                          <div className="flex flex-wrap gap-2">
                            {levels.map((level) => (
                              <button
                                key={level}
                                onClick={() => setLevelFilter(level)}
                                className={cn(
                                  "text-xs px-3 py-1.5 rounded-full transition-all",
                                  levelFilter === level
                                    ? "bg-primary text-primary-foreground"
                                    : "bg-background hover:bg-primary/10"
                                )}
                              >
                                {level === "All" ? "All Levels" : level === "general" ? "General" : `${level} Level`}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredAcademic.length === 0 ? (
                  <div className="col-span-full text-center py-12">
                    <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No academic resources found.</p>
                    <Button variant="link" onClick={() => { setSearchQuery(""); setSubjectFilter("All"); setLevelFilter("All") }}>
                      Clear filters
                    </Button>
                  </div>
                ) : (
                  filteredAcademic.map((resource, idx) => (
                    <AcademicCard key={resource.id} resource={resource} index={idx} />
                  ))
                )}
              </div>
            </div>
          </motion.div>
        )}

        {/* HUSTLE TAB */}
        {activeTab === "hustle" && (
          <motion.div
            key="hustle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="container mx-auto px-4 py-6"
          >
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col gap-4 mb-6">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search side hustles, skills, or earnings..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={() => setShowFilters(!showFilters)}
                    className={cn(showFilters && "bg-primary/10")}
                  >
                    <SlidersHorizontal className="w-4 h-4" />
                  </Button>
                </div>

                <AnimatePresence>
                  {showFilters && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 rounded-xl bg-muted">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">Category</p>
                        <div className="flex flex-wrap gap-2">
                          {hustleCategories.map((cat) => (
                            <button
                              key={cat}
                              onClick={() => setHustleFilter(cat)}
                              className={cn(
                                "text-xs px-3 py-1.5 rounded-full transition-all",
                                hustleFilter === cat
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-background hover:bg-primary/10"
                              )}
                            >
                              {cat}
                            </button>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredHustles.length === 0 ? (
                  <div className="col-span-full text-center py-12">
                    <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No side hustles found.</p>
                    <Button variant="link" onClick={() => { setSearchQuery(""); setHustleFilter("All") }}>
                      Clear filters
                    </Button>
                  </div>
                ) : (
                  filteredHustles.map((hustle, idx) => (
                    <HustleCard key={hustle.id} hustle={hustle} index={idx} />
                  ))
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t bg-muted/50 mt-12">
        <div className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <GraduationCap className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold">UNILAG Agent</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Built with ❤️ for UNILAG students. AI-powered campus companion for food, transport, academics, and hustles.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <button onClick={() => setActiveTab("food")} className="block text-muted-foreground hover:text-primary transition-colors">🍽️ Food Vendors</button>
                <button onClick={() => setActiveTab("transport")} className="block text-muted-foreground hover:text-primary transition-colors">🚌 Transport</button>
                <button onClick={() => setActiveTab("academic")} className="block text-muted-foreground hover:text-primary transition-colors">📚 Academic Resources</button>
                <button onClick={() => setActiveTab("hustle")} className="block text-muted-foreground hover:text-primary transition-colors">💰 Side Hustles</button>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-3">Built With</h4>
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="text-xs">Next.js 14</Badge>
                <Badge variant="outline" className="text-xs">React 18</Badge>
                <Badge variant="outline" className="text-xs">Tailwind CSS</Badge>
                <Badge variant="outline" className="text-xs">OpenStreetMap</Badge>
                <Badge variant="outline" className="text-xs">Groq AI</Badge>
                <Badge variant="outline" className="text-xs">Vercel</Badge>
              </div>
              <p className="text-xs text-muted-foreground mt-3">
                Zero to Agent Competition • Lagos, Nigeria • May 2026
              </p>
            </div>
          </div>
          <div className="text-center text-xs text-muted-foreground mt-8 pt-4 border-t">
            © 2026 UNILAG Agent. All rights reserved. Free forever. No credit card required.
          </div>
        </div>
      </footer>
    </div>
  )
}
