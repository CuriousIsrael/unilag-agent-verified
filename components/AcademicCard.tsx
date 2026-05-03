"use client"

import { AcademicResource } from "@/types"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Download, ExternalLink, BookOpen, Video, FileText, GraduationCap } from "lucide-react"
import { motion } from "framer-motion"

interface AcademicCardProps {
  resource: AcademicResource
  index?: number
}

export default function AcademicCard({ resource, index = 0 }: AcademicCardProps) {
  const typeIcons = {
    pdf: { icon: FileText, color: "text-red-500", bg: "bg-red-100 dark:bg-red-900/30" },
    video: { icon: Video, color: "text-blue-500", bg: "bg-blue-100 dark:bg-blue-900/30" },
    article: { icon: BookOpen, color: "text-green-500", bg: "bg-green-100 dark:bg-green-900/30" },
    course: { icon: GraduationCap, color: "text-purple-500", bg: "bg-purple-100 dark:bg-purple-900/30" },
  }

  const TypeIcon = typeIcons[resource.type].icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group border-2 border-transparent hover:border-primary/20 h-full flex flex-col">
        <CardHeader className="pb-3">
          <div className="flex items-start gap-3">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${typeIcons[resource.type].bg}`}>
              <TypeIcon className={`w-5 h-5 ${typeIcons[resource.type].color}`} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-sm leading-tight group-hover:text-primary transition-colors line-clamp-2">
                {resource.title}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <Badge variant="secondary" className="text-[10px]">{resource.subject}</Badge>
                <Badge variant="outline" className="text-[10px]">{resource.level} Level</Badge>
              </div>
            </div>
          </div>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col">
          <p className="text-xs text-muted-foreground line-clamp-3 mb-3 flex-1">
            {resource.description}
          </p>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span className="font-semibold">{resource.rating}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Download className="w-3.5 h-3.5" />
                <span>{resource.downloads.toLocaleString()}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-1">
              {resource.tags.slice(0, 3).map((tag, idx) => (
                <span key={idx} className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                  {tag}
                </span>
              ))}
            </div>

            <div className="pt-2 border-t flex items-center justify-between">
              <span className="text-[10px] text-muted-foreground">{resource.source}</span>
              <Button size="sm" variant="ghost" className="h-7 text-xs" asChild>
                <a href={resource.url} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-3.5 h-3.5 mr-1" />
                  Access
                </a>
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
