"use client"

import { motion } from "framer-motion"
import { Calendar, Clock, ArrowRight, Heart, MessageCircle, Share2, Search } from "lucide-react"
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

const allBlogPosts: BlogPost[] = [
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
  {
    id: 5,
    title: "Scholarship Opportunities for Nepali Students 2024",
    excerpt:
      "Comprehensive guide to fully-funded scholarships available for Nepali students across top universities in Europe and North America.",
    date: "March 10, 2024",
    readTime: "9 min read",
    category: "Scholarships",
    image: "/international-student.jpg",
    slug: "#",
    likes: 678,
    comments: 92,
  },
  {
    id: 6,
    title: "Visa Process Made Easy: Step-by-Step Guide",
    excerpt:
      "A comprehensive walkthrough of the student visa application process with tips from successful applicants and visa consultants.",
    date: "February 20, 2024",
    readTime: "12 min read",
    category: "Visa",
    image: "/nepali-student.jpg",
    slug: "#",
    likes: 445,
    comments: 68,
  },
]

export default function BlogPage() {
  const [likedPosts, setLikedPosts] = useState<number[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const filteredPosts = allBlogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = !selectedCategory || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const categories = Array.from(new Set(allBlogPosts.map((post) => post.category)))

  const toggleLike = (postId: number) => {
    setLikedPosts((prev) => (prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]))
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Breadcrumb Navigation */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="container px-4 md:px-6 mb-8"
      >
        <div className="flex items-center gap-2 text-sm">
          {["Home", "Insights"].map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-2"
            >
              <a href={index === 0 ? "/" : "#"} className="text-muted-foreground hover:text-primary transition-colors">
                {item}
              </a>
              {index < 1 && <span className="text-muted-foreground">/</span>}
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="container px-4 md:px-6 relative overflow-hidden pb-20">
        {/* Background elements */}
        <div className="absolute inset-0 -z-10 opacity-30">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        </div>

        <SectionTitle
          title="Latest Insights"
          subtitle="Stories, tips, and insights on global education and student success"
          highlightWord="Insights"
        />

        {/* Search and Filter Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12 space-y-6">
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-input bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === null
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              All Articles
            </motion.button>
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Blog Posts Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card rounded-xl overflow-hidden border border-border shadow-lg hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2"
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
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4"
                      whileHover={{ opacity: 1 }}
                    >
                      <p className="text-white text-sm font-semibold">Click to read more</p>
                    </motion.div>
                  </div>
                </Link>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <motion.div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{post.date}</span>
                    </motion.div>
                    <motion.div className="flex items-center gap-1">
                      <Clock size={14} />
                      <span>{post.readTime}</span>
                    </motion.div>
                  </div>
                  <Link href={post.slug}>
                    <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                  </Link>
                  <p className="text-muted-foreground mb-4 text-sm line-clamp-2">{post.excerpt}</p>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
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
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="flex items-center gap-1 hover:text-primary transition-colors"
                      >
                        <MessageCircle size={16} />
                        <span className="text-xs">{post.comments}</span>
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="flex items-center gap-1 hover:text-primary transition-colors"
                      >
                        <Share2 size={16} />
                      </motion.button>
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
        ) : (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center py-12">
            <p className="text-muted-foreground text-lg">No articles found. Try adjusting your search.</p>
          </motion.div>
        )}

        {/* Results Count */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 text-center text-sm text-muted-foreground"
        >
          Showing {filteredPosts.length} article{filteredPosts.length !== 1 ? "s" : ""}
        </motion.div>
      </div>
    </div>
  )
}
