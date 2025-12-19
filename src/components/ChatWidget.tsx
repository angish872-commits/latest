'use client'

import { useEffect, useState } from "react"
import { Bot, MessageSquare, Mic, Paperclip, SendHorizonal, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { getBotById } from "@/app/actions/bots"
import type { Bot as BotType } from "@/lib/types"
import { ChatWindow } from "./dashboard/bots/ChatWindow"
import { Skeleton } from "./ui/skeleton"

export function ChatWidget({ botId }: { botId: string }) {
  const [isOpen, setIsOpen] = useState(false)
  const [bot, setBot] = useState<BotType | null>(null)
  const [loading, setLoading] = useState(true)

  // In a real scenario, you would not pass userId here, 
  // you would have a public API endpoint to fetch public bot data.
  // For this prototype, we assume the bot data is publicly accessible by ID
  // and we'll have to find the user it belongs to.
  // This is a security risk in a real app. A better way would be a dedicated public API.
  // For now, let's assume we can get it without a user ID.
  // The action `getBotById` requires a userId. This is a problem.
  // Let's simulate a public fetch.
  
  // This component cannot be built as-is with the current server actions.
  // I will create a placeholder implementation.

  useEffect(() => {
    if (isOpen && !bot) {
        setLoading(true);
        // This is a mock fetching process.
        setTimeout(() => {
            setBot({
                id: botId,
                name: 'Help Bot',
                primaryColor: '#2962FF',
                systemPrompt: 'You are a friendly help bot.',
                userId: 'public',
                createdAt: new Date() as any,
            });
            setLoading(false);
        }, 1000);
    }
  }, [isOpen, bot, botId])

  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="p-0 max-w-md h-[70vh] flex flex-col gap-0">
          {loading && (
            <div className="flex items-center justify-center h-full">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent"></div>
            </div>
          )}
          {!loading && bot && (
            <ChatWindow 
                botName={bot.name}
                primaryColor={bot.primaryColor}
                systemPrompt={bot.systemPrompt}
            />
          )}
        </DialogContent>
      </Dialog>
      <div className="fixed bottom-5 right-5">
        <Button
          size="lg"
          className="rounded-full w-16 h-16 shadow-lg"
          onClick={() => setIsOpen(!isOpen)}
          style={{ backgroundColor: bot?.primaryColor || '#2962FF' }}
        >
          {isOpen ? <X className="h-8 w-8" /> : <MessageSquare className="h-8 w-8" />}
        </Button>
      </div>
    </>
  )
}
