"use client"

import type React from "react"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { Upload, X, FileCheck, AlertCircle } from "lucide-react"
import type { DocumentRequirement } from "@/types/visa"

interface UploadItemProps {
  requirement: DocumentRequirement
  file: File | null
  onFileChange: (file: File | null) => void
}

export function UploadItem({ requirement, file, onFileChange }: UploadItemProps) {
  const [isDragOver, setIsDragOver] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const validateFile = (file: File): boolean => {
    const extension = file.name.split(".").pop()?.toLowerCase()
    if (!extension || !requirement.acceptedFormats.includes(extension)) {
      setError(`Only ${requirement.acceptedFormats.join(", ")} files are accepted`)
      return false
    }

    const maxSize = 10 * 1024 * 1024 // 10MB
    if (file.size > maxSize) {
      setError("File size must be less than 10MB")
      return false
    }

    setError(null)
    return true
  }

  const handleFileSelect = (selectedFile: File) => {
    if (validateFile(selectedFile)) {
      onFileChange(selectedFile)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)

    const droppedFile = e.dataTransfer.files[0]
    if (droppedFile) {
      handleFileSelect(droppedFile)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = () => {
    setIsDragOver(false)
  }

  return (
    <div className="space-y-2">
      <div className="flex items-start justify-between">
        <div>
          <label className="flex items-center gap-2 font-semibold text-foreground">
            {requirement.name}
            {requirement.required && <span className="text-destructive text-sm">*</span>}
          </label>
          {requirement.description && <p className="text-sm text-muted-foreground mt-1">{requirement.description}</p>}
        </div>
        {file && (
          <span className="text-xs font-medium text-emerald-500 flex items-center gap-1">
            <FileCheck className="h-4 w-4" />
            Uploaded
          </span>
        )}
      </div>

      {!file ? (
        <motion.div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
            isDragOver ? "border-primary bg-primary/5" : "border-border hover:border-primary hover:bg-muted/50"
          }`}
          onClick={() => fileInputRef.current?.click()}
          whileHover={{ scale: 1.01 }}
        >
          <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
          <p className="font-medium text-foreground">Drop your file here or click to browse</p>
          <p className="text-xs text-muted-foreground mt-1">
            Accepted formats: {requirement.acceptedFormats.join(", ").toUpperCase()} • Max 10MB
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept={requirement.acceptedFormats.map((fmt) => `.${fmt}`).join(",")}
            onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
            className="hidden"
          />
        </motion.div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg p-4 flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <FileCheck className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="font-medium text-foreground text-sm">{file.name}</p>
              <p className="text-xs text-muted-foreground">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
          </div>
          <button
            onClick={() => onFileChange(null)}
            className="p-1 hover:bg-red-100 dark:hover:bg-red-900 rounded transition-colors text-destructive"
            aria-label="Remove file"
          >
            <X className="h-5 w-5" />
          </button>
        </motion.div>
      )}

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-destructive text-sm mt-2 bg-destructive/10 p-2 rounded"
        >
          <AlertCircle className="h-4 w-4" />
          {error}
        </motion.div>
      )}
    </div>
  )
}
