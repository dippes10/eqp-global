import { z } from "zod"

export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone must be at least 10 digits"),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

export const visaFormSchema = z.object({
  fullName: z.string().min(2, "Full name required"),
  email: z.string().email("Invalid email"),
  visaType: z.string().min(1, "Please select a visa type"),
  documents: z.array(z.string()).min(1, "At least one document required"),
})

export const blogCommentSchema = z.object({
  author: z.string().min(2, "Name required"),
  email: z.string().email("Invalid email"),
  comment: z.string().min(5, "Comment too short"),
})

export type ContactFormInput = z.infer<typeof contactFormSchema>
export type VisaFormInput = z.infer<typeof visaFormSchema>
export type BlogCommentInput = z.infer<typeof blogCommentSchema>
