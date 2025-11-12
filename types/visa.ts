export type VisaType = "Visitor" | "Student" | "Work" | "Skilled" | "Partner" | "Parent"

export interface DocumentRequirement {
  id: string
  name: string
  description?: string
  required: boolean
  order: number
  acceptedFormats: string[]
}

export interface VisaDocumentSet {
  visaType: VisaType
  requirements: DocumentRequirement[]
}
