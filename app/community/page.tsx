"use client"

import { motion } from "framer-motion"
import { Send, Smile, Paperclip, Users, MessageSquare } from "lucide-react"
import { useState, useRef, useEffect } from "react"
import { SectionTitle } from "@/components/section-title"

interface Message {
  id: number
  author: string
  avatar: string
  content: string
  timestamp: string
  isOwn?: boolean
  replies?: number
}

const initialMessages: Message[] = [
  {
    id: 1,
    author: "Raj Paudel",
    avatar: "/nepali-student.jpg",
    content: "Just got accepted to Cambridge! Thanks to EQP Global for the amazing guidance throughout the process.",
    timestamp: "2 hours ago",
    replies: 12,
  },
  {
    id: 2,
    author: "Priya Sharma",
    avatar: "/young-woman-student.png",
    content: "Anyone starting at LSE this autumn? Let's connect and maybe form a study group!",
    timestamp: "1 hour ago",
    replies: 5,
  },
  {
    id: 3,
    author: "Amit Niroula",
    avatar: "/nepali-male-student.jpg",
    content:
      "The visa consultation was super helpful. Really appreciate the detailed guidance provided by EQP Global team.",
    timestamp: "30 min ago",
    replies: 8,
  },
  {
    id: 4,
    author: "Samira Khan",
    avatar: "/international-student.jpg",
    content: "Does anyone have experience with scholarships at Australian universities? Looking for recommendations.",
    timestamp: "15 min ago",
    replies: 3,
  },
  {
    id: 5,
    author: "Nikita Ojha",
    avatar: "/diverse-user-avatars.png",
    content: "Heading to Oxford next semester! So excited to join the global community of Nepali students there.",
    timestamp: "5 min ago",
    replies: 7,
  },
]

export default function CommunityPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [newMessage, setNewMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    setIsLoading(true)
    setTimeout(() => {
      const message: Message = {
        id: messages.length + 1,
        author: "You",
        avatar: "/diverse-user-avatars.png",
        content: newMessage,
        timestamp: "now",
        isOwn: true,
        replies: 0,
      }
      setMessages([...messages, message])
      setNewMessage("")
      setIsLoading(false)
    }, 500)
  }

  const onlineCount = Math.floor(Math.random() * (50 - 20 + 1)) + 20

  return (
    <div className="min-h-screen pt-20 pb-20">
      {/* Breadcrumb Navigation */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="container px-4 md:px-6 mb-8"
      >
        <div className="flex items-center gap-2 text-sm">
          {["Home", "Community"].map((item, index) => (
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

      <div className="container px-4 md:px-6 relative overflow-hidden">
        {/* Background elements */}
        <div className="absolute inset-0 -z-10 opacity-30">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        </div>

        <SectionTitle
          title="Community Chat"
          subtitle="Connect with students, share experiences, and get support from a global network"
          highlightWord="Chat"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          {/* Header with Stats */}
          <div className="bg-gradient-to-r from-primary/5 to-accent/5 border border-border rounded-t-xl p-4 flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="font-semibold text-foreground">Global Student Community</h2>
              <p className="text-sm text-muted-foreground">1,234 members | {onlineCount} online now</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex -space-x-2">
                {[
                  "/nepali-student.jpg",
                  "/young-woman-student.png",
                  "/nepali-male-student.jpg",
                  "/international-student.jpg",
                ].map((avatar, i) => (
                  <img
                    key={i}
                    src={avatar || "/placeholder.svg"}
                    alt="member"
                    className="w-8 h-8 rounded-full object-cover border-2 border-background"
                  />
                ))}
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Users size={16} />
                <span>Active</span>
              </div>
            </div>
          </div>

          {/* Chat Container */}
          <div className="bg-card border-x border-b border-border rounded-b-xl overflow-hidden flex flex-col h-[600px]">
            {/* Messages Container with Scrolling */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-background">
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10, x: message.isOwn ? 20 : -20 }}
                  animate={{ opacity: 1, y: 0, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex gap-3 ${message.isOwn ? "flex-row-reverse" : ""}`}
                >
                  <div className="flex-shrink-0">
                    <img
                      src={message.avatar || "/placeholder.svg"}
                      alt={message.author}
                      className="w-10 h-10 rounded-full object-cover border-2 border-primary/10"
                    />
                  </div>
                  <div className={`flex flex-col gap-1 max-w-sm ${message.isOwn ? "items-end" : ""}`}>
                    <div className="text-xs font-medium text-muted-foreground flex items-center gap-2">
                      {message.author}
                      <span className="text-xs text-muted-foreground/60">{message.timestamp}</span>
                    </div>
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      className={`px-4 py-3 rounded-lg backdrop-blur-sm transition-all ${
                        message.isOwn
                          ? "bg-primary text-primary-foreground rounded-br-none"
                          : "bg-secondary/50 text-secondary-foreground rounded-bl-none border border-border"
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                    </motion.div>
                    {message.replies && message.replies > 0 && (
                      <motion.button
                        whileHover={{ x: 2 }}
                        className="text-xs text-primary hover:underline flex items-center gap-1 mt-1"
                      >
                        <MessageSquare size={12} />
                        {message.replies} {message.replies === 1 ? "reply" : "replies"}
                      </motion.button>
                    )}
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="border-t border-border p-4 bg-background/50 space-y-3">
              <div className="flex gap-3">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Paperclip size={20} />
                </motion.button>
                <input
                  type="text"
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1 bg-secondary/50 text-foreground placeholder-muted-foreground rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-primary transition-all border border-border"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Smile size={20} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSendMessage}
                  disabled={isLoading || !newMessage.trim()}
                  className="bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-primary-foreground rounded-lg p-2 transition-colors"
                  aria-label="Send message"
                >
                  <Send size={20} />
                </motion.button>
              </div>
              <p className="text-xs text-muted-foreground">Press Enter to send or click the send button</p>
            </div>
          </div>
        </motion.div>

        {/* Guidelines Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-4xl mx-auto mt-12 bg-card border border-border rounded-xl p-6"
        >
          <h3 className="text-lg font-bold mb-4">Community Guidelines</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex gap-2">
              <span className="text-primary font-bold">•</span>
              Be respectful and supportive of all community members
            </li>
            <li className="flex gap-2">
              <span className="text-primary font-bold">•</span>
              Share experiences and genuine advice to help others
            </li>
            <li className="flex gap-2">
              <span className="text-primary font-bold">•</span>
              No spam, self-promotion, or commercial content
            </li>
            <li className="flex gap-2">
              <span className="text-primary font-bold">•</span>
              Maintain confidentiality and privacy of shared information
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  )
}
