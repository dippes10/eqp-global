"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Clock } from "lucide-react"
import { visaRequirements } from "@/data/visa-requirements"
import type { VisaType } from "@/types/visa"

interface SummaryCardProps {
  visaType: VisaType
  uploadedDocs: Record<string, File | null>
  isComplete: boolean
}

export function SummaryCard({ visaType, uploadedDocs, isComplete }: SummaryCardProps) {
  const requirements = visaRequirements.find((r) => r.visaType === visaType)?.requirements || []
  const uploadedCount = Object.values(uploadedDocs).filter((f) => f !== null).length

  const handleSubmit = () => {
    console.log("[v0] Application submission triggered")
    alert(
      `✓ Application for ${visaType} visa submitted successfully!\n\nNote: This is a demo. Backend integration coming soon.`,
    )
  }

  const handleSaveProgress = () => {
    console.log("[v0] Saving progress...")
    const progressData = {
      visaType,
      uploadedDocs: Object.entries(uploadedDocs).reduce(
        (acc, [id, file]) => {
          acc[id] = file ? file.name : null
          return acc
        },
        {} as Record<string, string | null>,
      ),
      timestamp: new Date().toISOString(),
    }
    localStorage.setItem("visa-portal-progress", JSON.stringify(progressData))
    alert("✓ Progress saved locally!")
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="sticky top-24">
        <CardHeader className="border-b">
          <CardTitle className="text-lg">Application Summary</CardTitle>
        </CardHeader>
        <CardContent className="pt-6 space-y-6">
          {/* Uploaded Count */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Uploaded Documents</span>
              <span className="font-semibold text-foreground">{uploadedCount}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Total Required</span>
              <span className="font-semibold text-foreground">{requirements.filter((r) => r.required).length}</span>
            </div>
          </div>

          {/* Status */}
          <div className="pt-4 border-t">
            {isComplete ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-sm font-medium"
              >
                <CheckCircle className="h-5 w-5" />
                Ready to Submit
              </motion.div>
            ) : (
              <div className="flex items-center gap-2 text-amber-600 dark:text-amber-400 text-sm font-medium">
                <Clock className="h-5 w-5" />
                In Progress
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="space-y-3 pt-4 border-t">
            <button
              onClick={handleSubmit}
              disabled={!isComplete}
              className={`w-full py-2 px-4 rounded-lg font-medium transition-all ${
                isComplete
                  ? "bg-gradient-to-r from-sky-400 to-cyan-400 text-white hover:shadow-lg hover:scale-105"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              }`}
            >
              Submit Application
            </button>
            <button
              onClick={handleSaveProgress}
              className="w-full py-2 px-4 rounded-lg font-medium border border-border hover:bg-muted transition-colors text-foreground"
            >
              Save Progress
            </button>
          </div>

          {/* Info Text */}
          <p className="text-xs text-muted-foreground pt-4 border-t">
            Upload all required documents before submitting. You can save your progress and continue later.
          </p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
