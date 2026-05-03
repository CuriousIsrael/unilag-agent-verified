"use client"

import { useEffect, useState, useCallback } from "react"
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from "react-leaflet"
import L from "leaflet"
import { Vendor } from "@/types"
import { MapPin, Navigation, Phone, Clock, Star, Utensils, Bus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { formatCurrency } from "@/lib/utils"
import "leaflet/dist/leaflet.css"

// Fix Leaflet default icon issue in Next.js
const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

L.Marker.prototype.options.icon = DefaultIcon

// Custom icons for different vendor types
const foodIcon = new L.Icon({
  iconUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='18' fill='%23ef4444' stroke='white' stroke-width='3'/%3E%3Ctext x='20' y='25' text-anchor='middle' fill='white' font-size='18'%3E🍽️%3C/text%3E%3C/svg%3E",
  iconSize: [40, 40],
  iconAnchor: [20, 20],
  popupAnchor: [0, -20],
})

const transportIcon = new L.Icon({
  iconUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='18' fill='%233b82f6' stroke='white' stroke-width='3'/%3E%3Ctext x='20' y='25' text-anchor='middle' fill='white' font-size='18'%3E🚌%3C/text%3E%3C/svg%3E",
  iconSize: [40, 40],
  iconAnchor: [20, 20],
  popupAnchor: [0, -20],
})

const userIcon = new L.Icon({
  iconUrl: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='18' fill='%2310b981' stroke='white' stroke-width='3'/%3E%3Ctext x='20' y='25' text-anchor='middle' fill='white' font-size='18'%3E📍%3C/text%3E%3C/svg%3E",
  iconSize: [40, 40],
  iconAnchor: [20, 20],
  popupAnchor: [0, -20],
})

interface MapProps {
  vendors: Vendor[]
  userLocation?: { lat: number; lng: number } | null
  center?: [number, number]
  zoom?: number
  onVendorClick?: (vendor: Vendor) => void
  selectedVendor?: Vendor | null
}

function MapUpdater({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useMap()
  useEffect(() => {
    map.setView(center, zoom)
  }, [map, center, zoom])
  return null
}

function UserLocationMarker({ location }: { location: { lat: number; lng: number } }) {
  const map = useMap()

  useEffect(() => {
    map.setView([location.lat, location.lng], 16)
  }, [map, location])

  return (
    <>
      <Marker position={[location.lat, location.lng]} icon={userIcon}>
        <Popup>
          <div className="text-sm font-semibold">📍 Your Location</div>
        </Popup>
      </Marker>
      <Circle
        center={[location.lat, location.lng]}
        radius={100}
        pathOptions={{ color: "#10b981", fillColor: "#10b981", fillOpacity: 0.1 }}
      />
    </>
  )
}

export default function Map({
  vendors,
  userLocation,
  center = [6.5193, 3.3991],
  zoom = 15,
  onVendorClick,
  selectedVendor,
}: MapProps) {
  const [mapCenter, setMapCenter] = useState<[number, number]>(center)
  const [mapZoom, setMapZoom] = useState(zoom)

  useEffect(() => {
    if (selectedVendor) {
      setMapCenter(selectedVendor.coordinates)
      setMapZoom(17)
    }
  }, [selectedVendor])

  const getDirections = useCallback((vendor: Vendor) => {
    const url = `https://www.openstreetmap.org/directions?from=${userLocation?.lat || center[0]},${userLocation?.lng || center[1]}&to=${vendor.coordinates[0]},${vendor.coordinates[1]}#map=15/${vendor.coordinates[0]}/${vendor.coordinates[1]}`
    window.open(url, "_blank")
  }, [userLocation, center])

  return (
    <div className="w-full h-full rounded-2xl overflow-hidden shadow-xl border-2 border-border/50">
      <MapContainer
        center={mapCenter}
        zoom={mapZoom}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom={true}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapUpdater center={mapCenter} zoom={mapZoom} />

        {userLocation && <UserLocationMarker location={userLocation} />}

        {vendors.map((vendor) => (
          <Marker
            key={vendor.id}
            position={vendor.coordinates}
            icon={vendor.type === "food" ? foodIcon : transportIcon}
            eventHandlers={{
              click: () => onVendorClick?.(vendor),
            }}
          >
            <Popup className="custom-popup">
              <div className="min-w-[280px] p-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-bold text-lg leading-tight">{vendor.name}</h3>
                    <p className="text-xs text-muted-foreground">{vendor.category}</p>
                  </div>
                  <Badge variant={vendor.isOpen ? "success" : "destructive"} className="text-xs">
                    {vendor.isOpen ? "Open" : "Closed"}
                  </Badge>
                </div>

                <div className="flex items-center gap-1 mb-2">
                  <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                  <span className="text-sm font-semibold">{vendor.rating}</span>
                  <span className="text-xs text-muted-foreground">({vendor.reviews} reviews)</span>
                </div>

                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{vendor.description}</p>

                <div className="space-y-1.5 mb-3">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span className="line-clamp-1">{vendor.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{vendor.hours}</span>
                  </div>
                  {vendor.phone && (
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="w-4 h-4 text-primary" />
                      <span>{vendor.phone}</span>
                    </div>
                  )}
                </div>

                {vendor.menu && vendor.menu.length > 0 && (
                  <div className="mb-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                      Popular Items
                    </h4>
                    <div className="space-y-1">
                      {vendor.menu.slice(0, 3).map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-sm">
                          <span className="flex items-center gap-1">
                            {item.popular && <span className="text-amber-500">★</span>}
                            {item.name}
                          </span>
                          <span className="font-semibold">{formatCurrency(item.price)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {vendor.routes && vendor.routes.length > 0 && (
                  <div className="mb-3">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5">
                      Popular Routes
                    </h4>
                    <div className="space-y-1">
                      {vendor.routes.slice(0, 3).map((route, idx) => (
                        <div key={idx} className="flex justify-between items-center text-sm">
                          <span className="line-clamp-1">{route.from} → {route.to}</span>
                          <span className="font-semibold">{formatCurrency(route.price)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    className="flex-1"
                    onClick={() => getDirections(vendor)}
                  >
                    <Navigation className="w-4 h-4 mr-1" />
                    Directions
                  </Button>
                  {vendor.phone && (
                    <Button size="sm" variant="outline" className="flex-1" asChild>
                      <a href={`tel:${vendor.phone}`}>
                        <Phone className="w-4 h-4 mr-1" />
                        Call
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  )
}
