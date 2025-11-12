"use client"

import { motion } from "framer-motion"
import type { VisaType } from "@/types/visa"

interface StepProgressProps {
  current: number
  total: number
  visaType: VisaType
}

export function StepProgress({ current, total, visaType }: StepProgressProps) {
  const percentage = total > 0 ? (current / total) * 100 : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-background to-muted p-6 rounded-lg border border-border"
    >
      <div className="mb-2 flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-foreground">{visaType} Visa Application</h3>
          <p className="text-sm text-muted-foreground">
            {current} of {total} required documents uploaded
          </p>
        </div>
        <div className="text-2xl font-black text-primary">{Math.round(percentage)}%</div>
      </div>

      <div className="w-full h-3 bg-background rounded-full overflow-hidden border border-border">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-sky-400 to-cyan-400"
        />
      </div>

      {current === total && total > 0 && (
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-sm font-medium text-emerald-600 dark:text-emerald-400 mt-3"
        >
          ✓ All required documents uploaded! Ready to submit.
        </motion.p>
      )}
    </motion.div>
  )
}
