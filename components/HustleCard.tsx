"use client"

import { SideHustle } from "@/types"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Clock, DollarSign, CheckCircle2, AlertCircle, Briefcase, Mail, MessageCircle } from "lucide-react"
import { motion } from "framer-motion"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { useState } from "react"

interface HustleCardProps {
  hustle: SideHustle
  index?: number
}

export default function HustleCard({ hustle, index = 0 }: HustleCardProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: index * 0.05 }}
        onClick={() => setOpen(true)}
      >
        <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group border-2 border-transparent hover:border-primary/20 h-full flex flex-col">
          <CardHeader className="pb-3">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white">
                  <Briefcase className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-sm leading-tight group-hover:text-primary transition-colors">
                    {hustle.title}
                  </h3>
                  <Badge variant="secondary" className="text-[10px] mt-1">{hustle.category}</Badge>
                </div>
              </div>
              {hustle.verified && (
                <Badge variant="success" className="text-[10px]">
                  <CheckCircle2 className="w-3 h-3 mr-0.5" />
                  Verified
                </Badge>
              )}
            </div>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col">
            <p className="text-xs text-muted-foreground line-clamp-2 mb-3 flex-1">
              {hustle.description}
            </p>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-1 text-green-600 font-semibold">
                  <DollarSign className="w-3.5 h-3.5" />
                  {hustle.earnings}
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="w-3.5 h-3.5" />
                  {hustle.timeCommitment}
                </div>
              </div>

              <div className="flex items-center gap-1">
                <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                <span className="text-xs font-semibold">{hustle.rating}</span>
              </div>

              <div className="flex flex-wrap gap-1 pt-1">
                {hustle.skills.slice(0, 3).map((skill, idx) => (
                  <span key={idx} className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-primary" />
              {hustle.title}
            </DialogTitle>
            <DialogDescription>
              {hustle.category} • {hustle.verified ? "Verified Opportunity" : "Student Opportunity"}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="p-3 rounded-lg bg-muted">
              <p className="text-sm">{hustle.description}</p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                <p className="text-[10px] uppercase tracking-wider text-green-600 dark:text-green-400 font-semibold">Earnings</p>
                <p className="text-sm font-bold text-green-700 dark:text-green-300">{hustle.earnings}</p>
              </div>
              <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
                <p className="text-[10px] uppercase tracking-wider text-blue-600 dark:text-blue-400 font-semibold">Time</p>
                <p className="text-sm font-bold text-blue-700 dark:text-blue-300">{hustle.timeCommitment}</p>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-2">Requirements</h4>
              <ul className="space-y-1.5">
                {hustle.requirements.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold mb-2">Skills Needed</h4>
              <div className="flex flex-wrap gap-2">
                {hustle.skills.map((skill, idx) => (
                  <Badge key={idx} variant="secondary">{skill}</Badge>
                ))}
              </div>
            </div>

            {hustle.contact && (
              <div className="pt-2 border-t">
                <h4 className="text-sm font-semibold mb-2">Contact</h4>
                <div className="flex items-center gap-2 p-3 rounded-lg bg-muted">
                  {hustle.contact.includes("WhatsApp") ? (
                    <MessageCircle className="w-5 h-5 text-green-500" />
                  ) : (
                    <Mail className="w-5 h-5 text-blue-500" />
                  )}
                  <span className="text-sm font-medium">{hustle.contact}</span>
                </div>
              </div>
            )}

            <Button className="w-full" size="lg">
              Apply for this Opportunity
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
