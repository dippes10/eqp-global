"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { visaRequirements } from "@/data/visa-requirements"
import type { VisaType } from "@/types/visa"

interface VisaSelectorProps {
  onSelectVisa: (visa: VisaType) => void
}

export function VisaSelector({ onSelectVisa }: VisaSelectorProps) {
  const visaTypes = visaRequirements.map((v) => v.visaType)

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">Select Your Visa Type</h2>
        <p className="text-muted-foreground">
          Choose the visa category that matches your application to see the required documents.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visaTypes.map((visa, index) => {
          const visaData = visaRequirements.find((v) => v.visaType === visa)!
          const docCount = visaData.requirements.length
          const requiredCount = visaData.requirements.filter((r) => r.required).length

          return (
            <motion.div
              key={visa}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
            >
              <Card
                className="cursor-pointer hover:border-primary hover:shadow-lg transition-all h-full"
                onClick={() => onSelectVisa(visa)}
              >
                <CardHeader>
                  <CardTitle className="text-primary">{visa}</CardTitle>
                  <CardDescription>Australia {visa} Visa</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <p className="text-foreground">
                      <span className="font-semibold">{requiredCount}</span> required documents
                    </p>
                    <p className="text-muted-foreground">{docCount} documents total</p>
                  </div>
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-xs font-medium text-primary hover:underline">Continue →</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </motion.div>
  )
}
