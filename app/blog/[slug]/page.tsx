"use client"

import { motion } from "framer-motion"
import { Heart, MessageCircle, Share2, User, Calendar, Clock, ArrowLeft } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

const blogPosts: Record<string, any> = {
  "top-universities-2024": {
    title: "Top 10 Universities in the World for International Students",
    author: "Sarah Johnson",
    date: "Dec 10, 2024",
    readTime: 8,
    image: "/university-campus-architecture.jpg",
    content: `
# Top 10 Universities in the World for International Students

Choosing a university is one of the most important decisions of your life. International students face the additional challenge of navigating different education systems, visa requirements, and adapting to new cultures. Here's our comprehensive guide to the top universities that actively welcome international students.

## 1. University of Oxford, UK

Oxford stands as one of the world's oldest and most prestigious universities. With a strong commitment to international diversity, it hosts students from over 150 countries.

- **Key Facts:** Founded 1096, 38,000+ students
- **International Support:** Comprehensive international office, cultural societies
- **Scholarships:** Multiple scholarships for international students

## 2. Cambridge University, UK

A close rival to Oxford, Cambridge combines academic excellence with a supportive community for international students.

- **Research Excellence:** World-leading research across all disciplines
- **Student Life:** Vibrant college system supporting international integration
- **Opportunities:** Internship placements across the globe

## 3. Harvard University, USA

Harvard remains the gold standard in education with unparalleled resources and opportunities.

- **Prestige:** Ranked #1 globally in many disciplines
- **Financial Aid:** Generous aid packages regardless of nationality
- **Network:** Alumni network spanning across the world

## 4. Stanford University, USA

Located in Silicon Valley, Stanford offers unique opportunities in technology and entrepreneurship.

- **Innovation Hub:** Close ties with tech industry
- **Diverse Community:** 40% international student body
- **Career Prospects:** Exceptional post-graduation opportunities

## 5. MIT, USA

The Massachusetts Institute of Technology leads in engineering and technology fields.

- **Specialization:** World's best in engineering and computer science
- **Resources:** Cutting-edge facilities and research opportunities
- **International Presence:** Strong international student support system

## Getting Started

Ready to apply? The first step is understanding each university's requirements, application process, and available scholarships. Visit the official university websites or consult with our education consultants for personalized guidance.
    `,
  },
  "visa-process-simplified": {
    title: "Student Visa Process Simplified: A Step-by-Step Guide",
    author: "Mike Chen",
    date: "Dec 8, 2024",
    readTime: 10,
    image: "/passport-documents-travel.jpg",
    content: `
# Student Visa Process Simplified: A Step-by-Step Guide

Securing a student visa is an essential step in your international education journey. This guide breaks down the process for the UK, USA, Canada, and Australia.

## UK Student Visa (Tier 4)

### Requirements:
- Confirmed offer letter from a UK institution
- Proof of financial support
- English language proficiency (IELTS or equivalent)

### Timeline: 3-8 weeks

### Process:
1. Receive CAS (Confirmation of Acceptance for Studies)
2. Gather required documents
3. Apply through UK Visas and Immigration
4. Attend biometric appointment
5. Wait for decision

## USA F-1 Visa

### Requirements:
- I-20 form from your university
- Valid passport
- Proof of financial support ($30,000+)
- SEVIS registration

### Timeline: 4-6 weeks

### Process:
1. Complete SEVIS registration
2. Pay SEVIS fee
3. Apply at US Embassy
4. Complete DS-160 form
5. Attend visa interview

## Canada Student Permit

### Requirements:
- Letter of acceptance from Canadian institution
- Proof of financial support
- Valid passport
- Proof of English/French proficiency

### Timeline: 3-4 weeks

### Process:
1. Apply for permit online
2. Provide biometrics
3. Medical exam (if required)
4. Receive approval letter
5. Travel to Canada and collect permit at port of entry

## Australia Student Visa

### Requirements:
- CoE (Confirmation of Enrolment)
- Proof of financial capacity
- Health insurance (OSHC)
- English language requirements

### Timeline: 1-6 weeks

### Process:
1. Register with Australian university
2. Receive CoE
3. Apply through immi.homeaffairs.gov.au
4. Health check
5. Character assessment

## Pro Tips:
- Start your visa application immediately after receiving acceptance
- Maintain accurate records of all financial documents
- Prepare well for visa interviews
- Follow all requirements meticulously
    `,
  },
  "scholarship-opportunities": {
    title: "Hidden Scholarship Opportunities You Should Know About",
    author: "Emma Wilson",
    date: "Dec 5, 2024",
    readTime: 7,
    image: "/student-graduation-success.jpg",
    content: `
# Hidden Scholarship Opportunities You Should Know About

While many students focus on well-known scholarships, numerous lesser-known opportunities offer generous funding. Here are scholarships that deserve more attention:

## Merit-Based Scholarships

### Trinity College, Cambridge - Scholarship
- Covers: Full tuition + living expenses
- Eligibility: Academic excellence, any nationality
- Application: Through university

### University of Melbourne International Scholarship
- Covers: Partial tuition
- Eligibility: Academic merit
- Value: Up to 50% of tuition

## Country-Specific Opportunities

### Scholarship for South Asian Students

1. **LPDP (Indonesia's Endowment Fund)** - For regional cooperation
2. **Korean Government Scholarship Program** - Full coverage for selected students
3. **Japan MEXT Scholarship** - Highly competitive, fully funded

## Field-Specific Scholarships

### STEM Fields:
- Google Scholarships
- Microsoft TEALS Program
- AI and Machine Learning fellowships

### Humanities:
- Fulbright Program
- British Academy Scholarships
- Erasmus+ Programme

## Application Tips:
1. Research early - many scholarships open 1 year in advance
2. Prepare strong personal statements
3. Get excellent reference letters
4. Apply to multiple scholarships
5. Meet all deadlines
    `,
  },
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = blogPosts[params.slug]
  const [liked, setLiked] = useState(false)
  const [comments, setComments] = useState(0)

  if (!post) {
    return (
      <div className="min-h-screen pt-20 container px-4">
        <Link href="/blog" className="flex items-center gap-2 text-primary hover:text-primary/80 mb-8">
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </Link>
        <p className="text-center text-muted-foreground">Article not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-to-b from-primary/10 to-transparent mb-12"
      >
        <div className="container px-4 md:px-6 py-8">
          <Link href="/blog" className="flex items-center gap-2 text-primary hover:text-primary/80 mb-6">
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            {post.title}
          </motion.h1>

          <div className="flex flex-wrap gap-6 text-muted-foreground">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              {post.author}
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {post.date}
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              {post.readTime} min read
            </div>
          </div>
        </div>
      </motion.div>

      {/* Featured Image */}
      <motion.img
        src={post.image}
        alt={post.title}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="w-full h-96 object-cover mb-12"
      />

      {/* Content */}
      <div className="container px-4 md:px-6 max-w-3xl mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="prose prose-lg dark:prose-invert max-w-none"
        >
          {post.content.split("\n\n").map((paragraph: string, i: number) => {
            if (paragraph.startsWith("#")) {
              const level = paragraph.match(/^#+/)?.[0].length || 1
              const text = paragraph.replace(/^#+\s/, "")
              const Tag = `h${Math.min(level + 1, 6)}` as any
              return (
                <Tag key={i} className="font-bold mt-8 mb-4">
                  {text}
                </Tag>
              )
            }
            if (paragraph.startsWith("-") || paragraph.startsWith("1.")) {
              return (
                <ul key={i} className="list-disc list-inside mb-4">
                  {paragraph.split("\n").map((item: string, j: number) => (
                    <li key={j} className="text-muted-foreground">
                      {item.replace(/^[-1.]\s/, "")}
                    </li>
                  ))}
                </ul>
              )
            }
            return (
              <p key={i} className="text-muted-foreground leading-relaxed mb-4">
                {paragraph}
              </p>
            )
          })}
        </motion.div>

        {/* Engagement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 pt-8 border-t border-border flex items-center justify-between"
        >
          <div className="flex items-center gap-6">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setLiked(!liked)}
              className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
            >
              <Heart className={`h-5 w-5 ${liked ? "fill-red-500 text-red-500" : ""}`} />
              {liked ? "Liked" : "Like"}
            </motion.button>
            <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <MessageCircle className="h-5 w-5" />
              Comment
            </button>
            <button className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
              <Share2 className="h-5 w-5" />
              Share
            </button>
          </div>
          <Link href="/contact">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg font-semibold"
            >
              Get Help
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
