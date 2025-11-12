"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { VisaSelector } from "@/components/visa/visa-selector"
import { DocumentUploadForm } from "@/components/visa/document-upload-form"
import { StepProgress } from "@/components/visa/step-progress"
import { SummaryCard } from "@/components/visa/summary-card"
import { visaRequirements } from "@/data/visa-requirements"
import type { VisaType } from "@/types/visa"

export default function VisaPortalPage() {
  const [selectedVisa, setSelectedVisa] = useState<VisaType | null>(null)
  const [uploadedDocs, setUploadedDocs] = useState<Record<string, File | null>>({})

  useEffect(() => {
    if (selectedVisa) {
      const requirements = visaRequirements.find((r) => r.visaType === selectedVisa)
      if (requirements) {
        const docMap = requirements.requirements.reduce(
          (acc, req) => {
            acc[req.id] = null
            return acc
          },
          {} as Record<string, File | null>,
        )
        setUploadedDocs(docMap)
      }
    }
  }, [selectedVisa])

  const handleDocumentUpload = (docId: string, file: File | null) => {
    setUploadedDocs((prev) => ({
      ...prev,
      [docId]: file,
    }))
  }

  const requirements = selectedVisa ? visaRequirements.find((r) => r.visaType === selectedVisa)?.requirements || [] : []

  const requiredCount = requirements.filter((r) => r.required).length
  const uploadedCount = Object.entries(uploadedDocs).filter(
    ([docId, file]) => file !== null && requirements.find((r) => r.id === docId)?.required,
  ).length

  return (
    <main className="min-h-screen bg-background pt-20">
      <div className="container max-w-6xl mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 mb-8 text-sm text-muted-foreground"
        >
          <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
            <ChevronLeft className="h-4 w-4" />
            Back to Home
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <h1 className="text-4xl md:text-5xl font-black text-foreground mb-4 text-balance">
            Australia Visa
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-400">
              Document Portal
            </span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Streamline your visa application with our organized document upload system. Select your visa type and upload
            required documents in the correct order.
          </p>
        </motion.div>

        {!selectedVisa ? (
          <VisaSelector onSelectVisa={setSelectedVisa} />
        ) : (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            {/* Back Button */}
            <button
              onClick={() => setSelectedVisa(null)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border hover:bg-muted transition-colors text-sm font-medium"
            >
              <ChevronLeft className="h-4 w-4" />
              Change Visa Type
            </button>

            {/* Progress Bar */}
            <StepProgress current={uploadedCount} total={requiredCount} visaType={selectedVisa} />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Upload Form */}
              <div className="lg:col-span-2">
                <DocumentUploadForm
                  visaType={selectedVisa}
                  uploadedDocs={uploadedDocs}
                  onDocumentUpload={handleDocumentUpload}
                />
              </div>

              {/* Summary Card */}
              <div className="lg:col-span-1">
                <SummaryCard
                  visaType={selectedVisa}
                  uploadedDocs={uploadedDocs}
                  isComplete={uploadedCount === requiredCount}
                />
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </main>
  )
}
