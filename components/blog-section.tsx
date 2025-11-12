"use client"

import { motion } from "framer-motion"
import { Calendar, Clock, ArrowRight, Heart, MessageCircle, Share2 } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { useState } from "react"
import { SectionTitle } from "@/components/section-title"

interface BlogPost {
  id: number
  title: string
  excerpt: string
  date: string
  readTime: string
  category: string
  image: string
  slug: string
  likes: number
  comments: number
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Study Abroad Success: Nepali Students Excel in UK Universities",
    excerpt:
      "Discover how Nepali students are making their mark in prestigious UK institutions and the support systems that help them succeed globally.",
    date: "May 15, 2024",
    readTime: "8 min read",
    category: "Student Success",
    image: "/nepali-students-studying-abroad-in-library.jpg",
    slug: "#",
    likes: 234,
    comments: 45,
  },
  {
    id: 2,
    title: "Education Consultancy: Finding Your Perfect University Fit",
    excerpt:
      "Learn how professional education consultants guide students through the complex process of selecting and applying to universities worldwide.",
    date: "April 28, 2024",
    readTime: "10 min read",
    category: "Guidance",
    image: "/students-in-university-campus-with-graduation.jpg",
    slug: "#",
    likes: 567,
    comments: 78,
  },
  {
    id: 3,
    title: "Building Global Networks: International Student Communities",
    excerpt:
      "Explore how international student networks create lasting connections and provide invaluable support for Nepali scholars abroad.",
    date: "April 10, 2024",
    readTime: "6 min read",
    category: "Community",
    image: "/diverse-group-of-international-students-networking.jpg",
    slug: "#",
    likes: 456,
    comments: 62,
  },
  {
    id: 4,
    title: "Career Pathways: From University to Global Opportunities",
    excerpt:
      "Navigate the transition from academic life to career success with insights from experienced education consultants.",
    date: "March 25, 2024",
    readTime: "7 min read",
    category: "Career",
    image: "/young-professionals-in-modern-office-workspace.jpg",
    slug: "#",
    likes: 321,
    comments: 51,
  },
]

export function BlogSection() {
  const [likedPosts, setLikedPosts] = useState<number[]>([])

  const toggleLike = (postId: number) => {
    setLikedPosts((prev) => (prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]))
  }

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-transparent via-primary/5 to-transparent" id="blog">
      <div className="container px-4 md:px-6">
        <SectionTitle
          title="Latest Insights"
          subtitle="Stories, tips, and insights on global education and student success"
          highlightWord="Insights"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-xl overflow-hidden border border-border shadow-lg hover:shadow-2xl transition-all duration-300 group hover:-translate-y-1"
            >
              <Link href={post.slug} className="block">
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={post.image || "/placeholder.svg"}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4 bg-primary/90 backdrop-blur-sm text-primary-foreground px-3 py-1 rounded-full text-xs font-medium">
                    {post.category}
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </Link>
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} />
                    <span>{post.date}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={14} />
                    <span>{post.readTime}</span>
                  </div>
                </div>
                <Link href={post.slug}>
                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                </Link>
                <p className="text-muted-foreground mb-4 text-sm line-clamp-2">{post.excerpt}</p>

                <div className="flex items-center justify-between mb-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <button
                      onClick={(e) => {
                        e.preventDefault()
                        toggleLike(post.id)
                      }}
                      className="flex items-center gap-1 hover:text-primary transition-colors group"
                    >
                      <Heart
                        size={16}
                        className={`transition-all ${
                          likedPosts.includes(post.id) ? "fill-red-500 text-red-500" : "group-hover:text-red-500"
                        }`}
                      />
                      <span className="text-xs">{likedPosts.includes(post.id) ? post.likes + 1 : post.likes}</span>
                    </button>
                    <button className="flex items-center gap-1 hover:text-primary transition-colors">
                      <MessageCircle size={16} />
                      <span className="text-xs">{post.comments}</span>
                    </button>
                    <button className="flex items-center gap-1 hover:text-primary transition-colors">
                      <Share2 size={16} />
                    </button>
                  </div>
                  <Link
                    href={post.slug}
                    className="flex items-center text-primary font-medium hover:translate-x-1 transition-transform"
                  >
                    <span className="text-xs">Read</span>
                    <ArrowRight size={14} className="ml-1" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <a
            href="/blog"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-600 hover:to-cyan-600 text-white px-8 py-3 rounded-full font-medium transition-all duration-300 shadow-lg hover:shadow-primary/40"
          >
            <span>View all articles</span>
            <ArrowRight size={16} />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
