"use client"

import { motion } from "framer-motion"
import { Send, Smile, Paperclip } from "lucide-react"
import { useState } from "react"
import { SectionTitle } from "@/components/section-title"

interface Message {
  id: number
  author: string
  avatar: string
  content: string
  timestamp: string
  isOwn?: boolean
}

const initialMessages: Message[] = [
  {
    id: 1,
    author: "Raj Paudel",
    avatar: "/nepali-student.jpg",
    content: "Just got accepted to Cambridge! Thanks to EQP Global for the amazing guidance.",
    timestamp: "2 hours ago",
  },
  {
    id: 2,
    author: "Priya Sharma",
    avatar: "/young-woman-student.png",
    content: "Anyone starting at LSE this autumn? Let's connect!",
    timestamp: "1 hour ago",
  },
  {
    id: 3,
    author: "Amit Niroula",
    avatar: "/nepali-male-student.jpg",
    content: "The visa consultation was super helpful. Really appreciate the detailed guidance.",
    timestamp: "30 min ago",
  },
  {
    id: 4,
    author: "Samira Khan",
    avatar: "/international-student.jpg",
    content: "Does anyone have experience with scholarships at Australian universities?",
    timestamp: "15 min ago",
  },
]

export function ChatSection() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [newMessage, setNewMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)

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
      }
      setMessages([...messages, message])
      setNewMessage("")
      setIsLoading(false)
    }, 500)
  }

  return (
    <section className="py-20 md:py-28 bg-gradient-to-b from-transparent via-accent/5 to-transparent" id="chat">
      <div className="container px-4 md:px-6">
        <SectionTitle
          title="Community Chat"
          subtitle="Connect with students, share experiences, and get support from a global network"
          highlightWord="Chat"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-card border border-border rounded-xl overflow-hidden shadow-lg flex flex-col h-[500px]">
            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.map((message, index) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`flex gap-3 ${message.isOwn ? "flex-row-reverse" : ""}`}
                >
                  <div className="flex-shrink-0">
                    <img
                      src={message.avatar || "/placeholder.svg"}
                      alt={message.author}
                      className="w-9 h-9 rounded-full object-cover"
                    />
                  </div>
                  <div className={`flex flex-col gap-1 max-w-xs ${message.isOwn ? "items-end" : ""}`}>
                    <div className="text-xs font-medium text-muted-foreground">
                      {message.author}
                      <span className="ml-2 text-xs text-muted-foreground/60">{message.timestamp}</span>
                    </div>
                    <div
                      className={`px-4 py-2 rounded-lg ${
                        message.isOwn ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"
                      }`}
                    >
                      <p className="text-sm">{message.content}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input Area */}
            <div className="border-t border-border p-4 bg-background/50">
              <div className="flex gap-3">
                <button className="text-muted-foreground hover:text-foreground transition-colors">
                  <Paperclip size={20} />
                </button>
                <input
                  type="text"
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1 bg-secondary/50 text-foreground placeholder-muted-foreground rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-primary transition-all"
                />
                <button className="text-muted-foreground hover:text-foreground transition-colors">
                  <Smile size={20} />
                </button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSendMessage}
                  disabled={isLoading || !newMessage.trim()}
                  className="bg-primary hover:bg-primary/90 disabled:opacity-50 text-primary-foreground rounded-lg p-2 transition-colors"
                >
                  <Send size={20} />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
