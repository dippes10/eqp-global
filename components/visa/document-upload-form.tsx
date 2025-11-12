"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { UploadItem } from "@/components/visa/upload-item"
import { visaRequirements } from "@/data/visa-requirements"
import type { VisaType } from "@/types/visa"

interface DocumentUploadFormProps {
  visaType: VisaType
  uploadedDocs: Record<string, File | null>
  onDocumentUpload: (docId: string, file: File | null) => void
}

export function DocumentUploadForm({ visaType, uploadedDocs, onDocumentUpload }: DocumentUploadFormProps) {
  const requirements = visaRequirements.find((r) => r.visaType === visaType)?.requirements || []

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <Card>
        <CardHeader className="border-b">
          <CardTitle>Upload Documents</CardTitle>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="space-y-6">
            {requirements
              .sort((a, b) => a.order - b.order)
              .map((req, index) => (
                <motion.div
                  key={req.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <UploadItem
                    requirement={req}
                    file={uploadedDocs[req.id]}
                    onFileChange={(file) => onDocumentUpload(req.id, file)}
                  />
                </motion.div>
              ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
