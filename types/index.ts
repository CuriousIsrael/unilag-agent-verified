export interface Vendor {
  id: string
  name: string
  type: "food" | "transport"
  category: string
  description: string
  priceRange: "low" | "mid" | "high"
  rating: number
  reviews: number
  coordinates: [number, number]
  address: string
  phone?: string
  hours: string
  menu?: MenuItem[]
  routes?: TransportRoute[]
  image?: string
  tags: string[]
  isOpen: boolean
  distance?: number
}

export interface MenuItem {
  name: string
  price: number
  description: string
  popular?: boolean
}

export interface TransportRoute {
  from: string
  to: string
  price: number
  duration: string
  type: "bus" | "keke" | "bike" | "uber"
}

export interface AcademicResource {
  id: string
  title: string
  type: "pdf" | "video" | "article" | "course"
  subject: string
  level: "100" | "200" | "300" | "400" | "500" | "general"
  url: string
  source: string
  description: string
  rating: number
  downloads: number
  tags: string[]
  dateAdded: string
}

export interface SideHustle {
  id: string
  title: string
  category: string
  description: string
  requirements: string[]
  earnings: string
  timeCommitment: string
  skills: string[]
  contact?: string
  verified: boolean
  rating: number
}

export interface ChatMessage {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  isLoading?: boolean
}

export interface MapMarker {
  id: string
  position: [number, number]
  title: string
  type: "food" | "transport" | "academic" | "hustle"
  popupContent: string
}

export interface UserLocation {
  lat: number
  lng: number
  accuracy: number
}
