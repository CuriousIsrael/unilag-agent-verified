"use client"

import { Vendor } from "@/types"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, MapPin, Clock, Phone, Navigation, ChevronRight, Utensils, Bus } from "lucide-react"
import { formatCurrency } from "@/lib/utils"
import { motion } from "framer-motion"

interface VendorCardProps {
  vendor: Vendor
  onSelect: (vendor: Vendor) => void
  onGetDirections: (vendor: Vendor) => void
  index?: number
}

export default function VendorCard({ vendor, onSelect, onGetDirections, index = 0 }: VendorCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group border-2 border-transparent hover:border-primary/20"
        onClick={() => onSelect(vendor)}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
                vendor.type === "food" 
                  ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" 
                  : "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
              }`}>
                {vendor.type === "food" ? "🍽️" : "🚌"}
              </div>
              <div>
                <h3 className="font-bold text-base leading-tight group-hover:text-primary transition-colors">
                  {vendor.name}
                </h3>
                <p className="text-xs text-muted-foreground">{vendor.category}</p>
              </div>
            </div>
            <Badge 
              variant={vendor.isOpen ? "success" : "destructive"}
              className="text-[10px]"
            >
              {vendor.isOpen ? "● Open" : "● Closed"}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          <p className="text-sm text-muted-foreground line-clamp-2">{vendor.description}</p>

          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span className="font-semibold">{vendor.rating}</span>
              <span className="text-muted-foreground">({vendor.reviews})</span>
            </div>
            <div className="flex items-center gap-1 text-muted-foreground">
              <span className="font-semibold text-foreground">{vendor.priceRange === "low" ? "Budget" : vendor.priceRange === "mid" ? "Moderate" : "Premium"}</span>
              <span>•</span>
              <span>{vendor.type === "food" ? "Food" : "Transport"}</span>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <MapPin className="w-3.5 h-3.5 text-primary" />
              <span className="line-clamp-1">{vendor.address}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Clock className="w-3.5 h-3.5 text-primary" />
              <span>{vendor.hours}</span>
            </div>
          </div>

          {vendor.menu && vendor.menu.length > 0 && (
            <div className="pt-2 border-t">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                Top Items
              </p>
              <div className="space-y-1">
                {vendor.menu.slice(0, 2).map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm">
                    <span className="flex items-center gap-1">
                      {item.popular && <span className="text-amber-500 text-xs">★</span>}
                      <span className="line-clamp-1">{item.name}</span>
                    </span>
                    <span className="font-semibold text-primary">{formatCurrency(item.price)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {vendor.routes && vendor.routes.length > 0 && (
            <div className="pt-2 border-t">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                Popular Routes
              </p>
              <div className="space-y-1">
                {vendor.routes.slice(0, 2).map((route, idx) => (
                  <div key={idx} className="flex justify-between items-center text-sm">
                    <span className="line-clamp-1 text-xs">{route.from} → {route.to}</span>
                    <span className="font-semibold text-primary">{formatCurrency(route.price)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-2 pt-2">
            <Button 
              size="sm" 
              variant="outline" 
              className="flex-1 text-xs"
              onClick={(e) => {
                e.stopPropagation()
                onGetDirections(vendor)
              }}
            >
              <Navigation className="w-3.5 h-3.5 mr-1" />
              Directions
            </Button>
            {vendor.phone && (
              <Button size="sm" variant="outline" className="flex-1 text-xs" asChild>
                <a href={`tel:${vendor.phone}`} onClick={(e) => e.stopPropagation()}>
                  <Phone className="w-3.5 h-3.5 mr-1" />
                  Call
                </a>
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
